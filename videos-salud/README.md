# Videos de salud (formato vertical 2.5D con subtítulos karaoke)

Cada video vive en su carpeta `NN-tema/` con:
- `scenes.js`: las escenas animadas (dibujo por código en canvas), con sus tiempos.
- `voice.mp3`: la voz de Fish Audio (voz **Esqueleto voz**, id `a335d470fff248e8890dce6550a2874b`, modelo s2.1-pro).
- `words.json`: tiempos palabra por palabra (faster-whisper `small`, español).
- `video.mp4`: el resultado final. Una copia va en `../videos/<tema>.mp4`.

`engine/engine.html` tiene los elementos comunes: fondos, siluetas de personas, corazón, arterias, medidores, insignias, chips, subtítulos karaoke y transiciones. `engine/render.js` lo dibuja cuadro por cuadro con Playwright y mezcla la voz con un fondo musical suave.

## Cómo hacer uno nuevo
1. Elegir un tema de salud que no esté repetido (ver la lista abajo) y buscar 3–4 cifras reales de la OMS, la IDF, el CDC u otra fuente seria.
2. Guion de ~140–160 palabras: gancho "¿Sabías que...?", cifra grande, cómo funciona el órgano, qué pasa cuando falla, el remate más fuerte, consejos "Así que cuídate hoy: ...", la frase final "no avisa" y la llamada a compartir "Envíaselo a esa persona que...". Los números van en letras en el texto de la voz.
3. Voz: Fish Audio `text_to_speech` con la voz de arriba, `language: es`. Cuesta unos 1.000 créditos del paquete o unos 0,016 USD de crédito API.
4. `faster-whisper` → `words.json` (corregir las palabras mal transcritas).
5. Escribir `scenes.js` con `sc(inicio, fin, fondo, (t, lt) => {...})`. Fondos: `blue`, `red`, `green`, `dark`. Cada cifra se vuelve un objeto que se ve.
6. `node engine/render.js NN-tema "1,5,10"` para ver cuadros de prueba, y `node engine/render.js NN-tema` para el video final.

## Sonido
Voz de Fish Audio + efectos gratuitos de la biblioteca de Fish Audio en `engine/sfx/` (whoosh en cada cambio de escena, pop al aparecer insignias y chips, alerta en cada ✓), más un fondo musical suave sintetizado. `render.js` los coloca solo y guarda los tiempos en `sfx.json`.

## Temas ya hechos
- 01 presión alta (hipertensión)
- 02 diabetes
- 03 hígado graso
- 04 sedentarismo
- 05 sal
- 06 salud dental
- 07 tabaco
