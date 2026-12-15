# Probar la app en tu teléfono
Guía para entregar al usuario. Antes de entregarla, reemplaza lo que está entre corchetes.

1. **Instala Expo Go** desde la tienda de tu teléfono y mira qué SDK muestra. Tiene que ser el [58].
2. **Abre este enlace en el computador:** [enlace del verificador]. Snack se abre con el SDK y las dependencias cargadas.
3. **Pega el código:** borra el contenido de `App.js` y pega el que recibiste. Abajo no debe quedar ningún error en rojo.
4. **Abre la app en el teléfono:** elige «My Device» y escanea el código QR.
5. **Haz estas cinco pruebas** con un nombre y un teléfono inventados:

| N.º | Qué haces | Qué debe pasar | Qué pasó |
| --- | --- | --- | --- |
| 1 | Abres cada pestaña | Todas cargan | |
| 2 | Guardas el formulario vacío | Te dice qué falta | |
| 3 | Escribes en el último campo | El teclado no lo tapa | |
| 4 | Guardas, cierras Expo Go y vuelves a abrir | Lo guardado sigue ahí | |
| 5 | [Usas la función inteligente] | [Resultado esperado] | |

6. **Cuéntame:** modelo del teléfono, SDK y qué pasó en cada prueba.

## Si algo falla

| Mensaje | Qué hacer |
| --- | --- |
| «is not defined in dependencies» | Toca «Add dependency» junto al mensaje |
| «Project is incompatible with this version of Expo Go» | Elige en Snack el mismo SDK que muestra Expo Go |
| Otro | Envía una captura sin datos personales |

La vista «Web» de Snack sirve para una revisión rápida, pero no cuenta como prueba en teléfono.
