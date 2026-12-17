# Inventario y ventas (mini app)

Un solo archivo (`index.html`). Funciona en celular y en computadora.

- **Inventario**: productos con su saldo inicial en cajas (y paquetes por caja). Cada factura los descuenta. Puedes registrar entradas (compras o producción) y salidas o ajustes.
- **Ventas** mes por mes, como en el reporte de Excel: valor, IVA, total, cancelado, saldo, retención de renta, retención de IVA (30 % / 70 % / 100 %), cajas, paquetes y comisión.
- **Envíos**: estado (pendiente, preparando, enviado, entregado), transportista, guía, destino y fecha.
- **Por cobrar**: facturas con saldo de todos los meses (la hoja "FACT PEN"), con registro de cobros.
- **Importar**: .xlsx, .xls, .ods o .csv. Detecta los encabezados y el mes de cada hoja. También restaura respaldos .json.
- **Reportes**: Excel del mes o del año (una hoja por mes, más FACT PEN e INVENTARIO) y PDF con el logo de la empresa.
- **Empresa**: nombre, RUC, logo, IVA y retenciones por defecto.

Si lo subes a Netlify, Vercel o Cloudflare Pages, los datos se guardan en el navegador (localStorage). Usa "Descargar respaldo" de vez en cuando.
