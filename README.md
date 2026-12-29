# Club de Sellos

> **La app actual es `club/index.html`** (Firebase Auth + Firestore). Se sube a Netlify como un solo archivo.
> Usa un proyecto de Firebase propio, separado de la agenda de citas: pon su `firebaseConfig` en `club/index.html` (hoy todavía tiene la del proyecto anterior).
> En Firebase: activa Authentication con correo/contraseña, crea Firestore y publica `club/firestore.rules` completo.
> Administrador: crea `admins/{UID}` a mano en la consola. Entra por `?panel&admin` y aprueba los negocios registrados.
>
> Lo que sigue describe la versión anterior con Supabase (`web/`), que no es la publicada.

Tarjetas de fidelidad digitales: el cliente escanea un QR, guarda su tarjeta en el celular (web o Google Wallet) y el negocio suma sellos desde la caja.

## Páginas (`web/`)
| Archivo | Quién lo usa | Qué hace |
|---|---|---|
| `index.html` | Público | Landing de venta y demo |
| `panel.html` | Dueño | Crear cuenta y negocio, diseñar la tarjeta, ver el QR del mostrador y la lista de clientes |
| `unirse.html?n=SLUG` | Cliente | Formulario de registro (se abre desde el QR del mostrador) |
| `tarjeta.html?t=TOKEN` | Cliente | Su tarjeta con sellos y QR, más el botón de Google Wallet |
| `caja.html` | Personal | Escáner con la cámara: +1 sello, deshacer, canjear |

## Puesta en marcha
1. Crea un proyecto en [supabase.com](https://supabase.com) (el plan gratis alcanza).
2. Ejecuta `supabase/migrations/001_init.sql` en el SQL Editor.
3. En `web/config.js` pon la URL y la anon key del proyecto (Settings → API).
4. Sube la carpeta `web/` a Netlify, Vercel o Cloudflare Pages. La cámara exige HTTPS.
5. Abre `panel.html`, crea tu cuenta y tu negocio, e imprime el QR.

Para que un cajero entre a `caja.html`, crea su usuario y agrégalo en SQL:
`insert into staff values ('<business_id>', '<user_id>', 'cajero');`

## Google Wallet (opcional)
1. Crea una cuenta de emisor en Google Pay & Wallet Console y anota el **Issuer ID**.
2. En Google Cloud: activa la *Google Wallet API*, crea una cuenta de servicio, descarga su clave JSON y dale acceso en la consola de Wallet.
3. Despliega la función y sus secretos:
   ```bash
   supabase functions deploy google-wallet --no-verify-jwt
   supabase secrets set GOOGLE_ISSUER_ID=... GOOGLE_SA_EMAIL=... GOOGLE_SA_PRIVATE_KEY="$(jq -r .private_key clave.json)"
   ```
4. En `config.js` pon `GOOGLE_WALLET: true`.

Mientras Google no apruebe tu emisor, los pases solo funcionan para las cuentas de prueba que agregues en la consola.

## Pendiente (siguientes fases)
- Apple Wallet (`.pkpass`): requiere cuenta Apple Developer y certificado de Pass Type ID.
- Mensajes automáticos (cumpleaños, "te extrañamos") con una tarea programada (`pg_cron`) que actualice el pase.
- Aviso por cercanía: coordenadas del local en la clase del pase.
- Más tipos de tarjeta: puntos, membresía, cupón.
