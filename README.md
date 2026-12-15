# AeroVisual · Una perspectiva diferente

App móvil para elegir un servicio audiovisual con drones en Guayaquil y preparar una solicitud de cotización. Las solicitudes se guardan **solo en el teléfono**; la app no las envía al negocio.

Proyecto universitario de Sistemas Inteligentes. Versión 1.1.0, 15 de diciembre de 2026.

## Abrir en Expo Snack

1. Abre <https://snack.expo.dev> en el computador.
2. Mira qué SDK usa tu Expo Go. Abre Expo Go en el teléfono y busca la versión de SDK en la pantalla de inicio o en los ajustes.
3. En Snack, elige **ese mismo SDK** en el selector de versión. Con el Expo Go de las tiendas, a diciembre de 2026, es el **58**. Snack puede abrir con otro por defecto.
4. Borra el contenido de `App.js` y pega el de [`app/App.js`](app/App.js).
5. Si Snack pide agregar dependencias, acepta. También puedes pegarlas en su `package.json`:

```json
{
  "dependencies": {
    "@expo/vector-icons": "^15.0.2",
    "@react-native-async-storage/async-storage": "2.2.0",
    "react-native-safe-area-context": "~5.11.1"
  }
}
```

Con otro SDK, acepta la versión que proponga Snack. La única que cambia entre los SDK probados es `react-native-safe-area-context`:

| SDK | safe-area-context | async-storage |
| --- | --- | --- |
| 54 | ~5.6.0 | 2.2.0 |
| 56 | ~5.7.0 | 2.2.0 |
| 58 | ~5.11.1 | 2.2.0 |

6. Elige **Web** para una vista rápida o **My Device** y escanea el código QR con el teléfono.

### Si aparece «Project is incompatible with this version of Expo Go»

El SDK de Snack y el de Expo Go no coinciden. Cambia el SDK en Snack. No hay que tocar el código.

## Ejecutar en el computador

Requiere Node.js. Desde la carpeta `app/`:

```bash
npm install
npx expo start   # escanea el QR con Expo Go
npm test         # 59 pruebas automatizadas
```

## Pantallas

| Pantalla | Qué hace |
| --- | --- |
| Inicio | Presenta el negocio y explica cuándo usar el asistente o los servicios |
| Servicios | Seis servicios con detalle, sin precios |
| Asistente | Cuatro preguntas, una recomendación explicada y su comparación con la alternativa |
| Solicitud | Formulario validado y confirmación con número |
| Historial | Lista, detalle y eliminación con confirmación |

## Documentación

- [docs/TECNICA.md](docs/TECNICA.md): arquitectura, recomendador, datos y decisiones.
- [docs/PRUEBAS.md](docs/PRUEBAS.md): qué se probó, qué falta y lista para el teléfono.
- [docs/PRIVACIDAD.md](docs/PRIVACIDAD.md): política de privacidad.
- [avance-3/Mejoras_v1.1.0.md](avance-3/Mejoras_v1.1.0.md): hallazgos de la validación y mejoras aplicadas.
- [BITACORA.md](BITACORA.md): errores encontrados y corregidos.
- [CHANGELOG.md](CHANGELOG.md): cambios por versión.

## Limitaciones

- No envía solicitudes, no muestra precios y no tiene cuentas ni copia de seguridad.
- Si se borra Expo Go o sus datos, se pierden las solicitudes.
- Los puntajes del recomendador son una propuesta académica. AeroVisual no los ha validado.
- Es una demostración en Expo Snack y Expo Go. No equivale a publicarla en Google Play o App Store.
