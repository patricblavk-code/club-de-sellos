# Inventario y envíos · mini app

App de una sola página (`index.html`) para celular y computadora. Funciona sin servidor: se puede subir tal cual a Netlify.

- **Inventario en paquetes** (1 caja = 25 paquetes, configurable), con el detalle en cajas.
- **Lo que hay y lo que va a llegar**: pedidos "por llegar" y botón "Ya llegó", que también acepta recepciones parciales.
- **Envíos por cliente** con su destino (ciudad) y estado: pendiente, preparando, enviado o entregado.
- **Clientes**: cuántos paquetes o cajas se llevó cada uno y a dónde fueron, por mes o por año.
- **Empezar o cuadrar con tu archivo**: sube un Excel o un PDF con tu inventario (producto y cantidad en cajas, paquetes o ambas). Los productos nuevos se crean con ese saldo; los que ya existen se ajustan para que cuadren con el archivo. También lee los reportes de ventas en Excel.
- **Reportes en PDF por mes** (general, por cliente, inventario) y en Excel (mes y año), con el logo de la empresa.
- Los datos se guardan en el dispositivo; desde Ajustes se puede bajar y restaurar un respaldo.
