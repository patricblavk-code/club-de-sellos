# Inventario y ventas (mini app)

Un solo archivo (`index.html`). Funciona en celular y en computadora.

- **Inventario en paquetes** (1 caja = 25 paquetes, configurable): saldo inicial, entradas, salidas y ajuste por conteo físico. Cada factura descuenta los paquetes que se lleva el cliente.
- **Clientes**: paquetes que se llevó cada cliente, por mes o por año.
- **Ventas** mes por mes, como en el reporte de Excel: valor, IVA, total, cancelado, saldo, retención de renta, retención de IVA (30 % / 70 % / 100 %), cajas, paquetes y comisión.
- **Envíos**: estado (pendiente, preparando, enviado, entregado), transportista, guía, destino y fecha.
- **Por cobrar**: facturas con saldo de todos los meses (la hoja "FACT PEN"), con registro de cobros.
- **Importar**: .xlsx, .xls, .ods o .csv. Detecta los encabezados y el mes de cada hoja. También restaura respaldos .json.
- **Reportes**: Excel del mes o del año (una hoja por mes, más FACT PEN e INVENTARIO) y PDF con el logo de la empresa.
- **Empresa**: nombre, RUC, logo, IVA y retenciones por defecto.

Si lo subes a Netlify, Vercel o Cloudflare Pages, los datos se guardan en el navegador (localStorage). Usa "Descargar respaldo" de vez en cuando.
