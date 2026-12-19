# Pedidos · Comida Típica

Mini app para tomar pedidos en el restaurante (12 mesas). Es un solo archivo: `index.html`.

**Flujo:** Nuevo pedido (mesa + platos) → Por entregar (checklist por plato) → Por cobrar (filtrar por mesa, total, vuelto) → Cobrados (ventas del día, efectivo / transferencia). La pestaña Días muestra el historial por fecha.

- Platos y precios se editan en la pestaña **Menú** (los precios que trae son de ejemplo).
- Los datos se guardan en el navegador del dispositivo (localStorage). Usa "Copia de seguridad" de vez en cuando.
- Para publicarla: sube la carpeta `pedidos/` a Netlify (arrastrar y soltar).
