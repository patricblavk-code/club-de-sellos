// Utilidades compartidas
const sb = supabase.createClient(CDS.SUPABASE_URL, CDS.SUPABASE_ANON_KEY);
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const qs = (k) => new URLSearchParams(location.search).get(k);
const cup = '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2418" stroke-width="2.2" stroke-linecap="round"><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17"/></svg>';
function passHTML(c) {
  const b = c.business, n = Math.min(c.stamps, b.goal);
  let st = ""; for (let i = 0; i < b.goal; i++) st += `<div class="st${i < n ? " on" : ""}">${i < n ? cup : ""}</div>`;
  return `<div class="pass" style="background:${/^#[0-9a-f]{6}$/i.test(b.color) ? b.color : "#3b2418"}">
   <div class="ph"><b><i>${esc(b.name[0])}</i>${esc(b.name)}</b><span><small>SELLOS</small>${n}/${b.goal}</span></div>
   <div class="stamps">${st}</div>
   <div class="meta"><span>CLIENTE<b>${esc(c.name)}</b></span><span style="text-align:right">PREMIOS<b>${c.rewards}</b></span></div>
   <div class="qr" id="qr"></div><p class="pz">Premio: ${esc(b.prize)}</p></div>`;
}
function drawQR(el, text, size = 150) { el.innerHTML = ""; new QRCode(el, { text, width: size, height: size, correctLevel: QRCode.CorrectLevel.M }); }
async function walletLink(token) {
  if (!CDS.GOOGLE_WALLET) return null;
  const { data, error } = await sb.functions.invoke("google-wallet", { body: { token, action: "save" } });
  return error ? null : data.url;
}
function msg(el, t, bad) { el.textContent = t; el.style.color = bad ? "#e11d48" : ""; }
