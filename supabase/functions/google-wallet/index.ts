// Edge Function: pases de Google Wallet (tarjeta de fidelidad)
// POST { token, action: "save" | "sync" }
//  - save: devuelve el enlace "Añadir a Google Wallet"
//  - sync: actualiza los sellos del pase ya guardado (llamar después de sellar)
// Secretos: GOOGLE_ISSUER_ID, GOOGLE_SA_EMAIL, GOOGLE_SA_PRIVATE_KEY (PEM)
import { createClient } from "npm:@supabase/supabase-js@2";

const ISSUER = Deno.env.get("GOOGLE_ISSUER_ID")!;
const SA_EMAIL = Deno.env.get("GOOGLE_SA_EMAIL")!;
const SA_KEY = (Deno.env.get("GOOGLE_SA_PRIVATE_KEY") ?? "").replace(/\\n/g, "\n");
const API = "https://walletobjects.googleapis.com/walletobjects/v1";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, content-type, apikey" };

const b64u = (b: ArrayBuffer | string) =>
  btoa(typeof b === "string" ? unescape(encodeURIComponent(b)) : String.fromCharCode(...new Uint8Array(b)))
    .replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");

let keyP: Promise<CryptoKey> | null = null;
function key() {
  keyP ??= crypto.subtle.importKey("pkcs8",
    Uint8Array.from(atob(SA_KEY.replace(/-----[^-]+-----|\s/g, "")), (c) => c.charCodeAt(0)),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  return keyP;
}
async function sign(payload: unknown) {
  const data = b64u(JSON.stringify({ alg: "RS256", typ: "JWT" })) + "." + b64u(JSON.stringify(payload));
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", await key(), new TextEncoder().encode(data));
  return data + "." + b64u(sig);
}
async function accessToken() {
  const now = Math.floor(Date.now() / 1000);
  const assertion = await sign({ iss: SA_EMAIL, scope: "https://www.googleapis.com/auth/wallet_object.issuer",
    aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 });
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST",
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }) });
  return (await r.json()).access_token as string;
}

const ids = (slug: string, token: string) => ({ cls: `${ISSUER}.club-${slug}`, obj: `${ISSUER}.card-${token}` });
const str = (v: string) => ({ defaultValue: { language: "es", value: v } });

function build(c: any) {
  const b = c.business, { cls, obj } = ids(b.slug, c.token);
  const klass = {
    id: cls, issuerName: b.name, programName: `Club ${b.name}`, hexBackgroundColor: b.color,
    reviewStatus: "UNDER_REVIEW",
    programLogo: { sourceUri: { uri: Deno.env.get("LOGO_URL") ?? "https://storage.googleapis.com/wallet-lab-tools-codelab-artifacts-public/pass_google_logo.jpg" } },
    // Aviso por cercanía: añade coordenadas del local (lat/lng) aquí si las tienes
  };
  const object = {
    id: obj, classId: cls, state: "ACTIVE", accountName: c.name, accountId: c.token,
    loyaltyPoints: { label: "Sellos", balance: { string: `${c.stamps}/${b.goal}` } },
    secondaryLoyaltyPoints: { label: "Premios", balance: { int: c.rewards } },
    barcode: { type: "QR_CODE", value: c.token, alternateText: c.token.slice(0, 6).toUpperCase() },
    textModulesData: [{ id: "premio", header: "Premio", body: b.prize }],
  };
  return { klass, object };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    if (!ISSUER || !SA_EMAIL || !SA_KEY) throw new Error("Google Wallet no está configurado");
    const { token, action } = await req.json();
    const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: c, error } = await db.rpc("get_card", { p_token: token });
    if (error || !c) throw new Error("tarjeta no encontrada");
    const { klass, object } = build(c);

    if (action === "save") {
      const jwt = await sign({ iss: SA_EMAIL, aud: "google", typ: "savetowallet", origins: [],
        payload: { loyaltyClasses: [klass], loyaltyObjects: [object] } });
      return Response.json({ url: `https://pay.google.com/gp/v/save/${jwt}` }, { headers: cors });
    }
    if (action === "sync") {
      const at = await accessToken();
      const r = await fetch(`${API}/loyaltyObject/${encodeURIComponent(object.id)}`, { method: "PATCH",
        headers: { Authorization: `Bearer ${at}`, "Content-Type": "application/json" },
        body: JSON.stringify({ loyaltyPoints: object.loyaltyPoints, secondaryLoyaltyPoints: object.secondaryLoyaltyPoints }) });
      // 404 = el cliente aún no guardó el pase: no es error
      return Response.json({ ok: r.ok || r.status === 404 }, { headers: cors });
    }
    throw new Error("acción inválida");
  } catch (e) {
    return Response.json({ error: String((e as Error).message) }, { status: 400, headers: cors });
  }
});
