# Prueba de portabilidad del Skill mobile-app-builder

- **Versión evaluada:** 2.1
- **Quién la evaluó:** otro estudiante
- **Encargo:** app móvil básica para una barbería, con servicios, recomendaciones, reservas e historial
- **Fecha que muestran las capturas:** 15 de diciembre de 2026
- **Fuente:** [Informe_prueba_mobile_app_builder.pdf](Informe_prueba_mobile_app_builder.pdf)
- **Versión resultante:** 2.2, **todavía sin evaluar por otro estudiante**

## Conclusión

El Skill funcionó en otra cuenta y con otro tipo de negocio: generó una app que se abrió en Expo Snack. La portabilidad fue **parcial**, porque el estudiante necesitó orientación para instalarlo, elegir opciones y cargar la app.

## Resultados

| Pregunta | Respuesta del informe |
| --- | --- |
| Tiempo | Entre 35 y 40 minutos, estimado |
| ¿Fue fácil de usar? | Sí; organizó el proceso por etapas y pidió confirmar el alcance |
| ¿Generó la app sin ayuda? | El código sí. La instalación, las opciones y la carga en Snack necesitaron guía paso a paso |
| Problemas | Faltaba `@react-native-async-storage/async-storage` en Snack. Se resolvió agregándola |
| Otras observaciones | Convendría adaptar los precios de COP a la moneda local |

### Pruebas, por tipo

| Tipo | Qué se hizo | Quién lo informó | Resultado |
| --- | --- | --- | --- |
| Automatizada | 10 pruebas de lógica con Node 22 | Claude, según el informe | Ejecutadas; el informe no detalla cada resultado |
| Automatizada | Comprobación de sintaxis de App.js | Claude, según el informe | Ejecutada; la captura 8 indica que no hubo errores |
| Manual, en Snack | Catálogo, formulario, una reserva en el historial y una recomendación | El estudiante, con capturas | Observado. Las capturas 10 y 11 muestran la vista web con SDK 58 |
| Manual, en teléfono | Expo Go en un dispositivo físico | Nadie | El informe no afirma que se haya completado |

## Limitaciones

- Participó una sola persona y se creó una sola app. No permite generalizar.
- El tiempo es una estimación, no una medición.
- El estudiante recibió ayuda. No fue una prueba sin asistencia.
- No hay evidencia de funcionamiento en un teléfono.
- No se revisaron el código ni el ZIP de la barbería; este documento se basa en el informe y sus capturas.

## Qué se aprendió

**La v2.1 ya avisaba, y no bastó.** En las capturas, Claude pregunta el SDK de Expo Go y pide agregar AsyncStorage. Aun así, el error apareció en Snack. La causa probable es que se pegó solo `App.js`, sin la lista de dependencias. Es una interpretación; el informe no lo confirma.

Por eso la v2.2 no repite el aviso: entrega un enlace que carga las dependencias antes de pegar el código.

## Cambios implementados en la v2.2

| Hallazgo o sugerencia | Qué tenía la v2.1 | Cambio |
| --- | --- | --- |
| Dependencia faltante | Aviso para agregarla | Script que compara lo importado con lo declarado y genera un enlace a Snack |
| Compatibilidad entre SDK y Expo Go | Pregunta por el SDK | Control obligatorio antes de entregar; el script avisa si no coinciden |
| Precios en COP | Nada | Pregunta por país, moneda y región, y una constante `REGION` para toda la app |
| Guía de pruebas móviles | Puntos dentro de una lista general | Guía corta con seis pasos, cinco pruebas y soluciones a errores comunes |
| Pruebas automatizadas y manuales mezcladas | Clasificación solo por origen | Separación por tipo, con dos tablas que no se suman |

Se mantienen las seis etapas.

**Alcance real de la automatización.** El Skill no puede instalar paquetes dentro de Snack. El enlace usa los parámetros que [documenta Expo](https://github.com/expo/snack/blob/main/docs/url-query-parameters.md), y el usuario todavía debe pegar el código.

## Estado de la v2.2

| Comprobación | Tipo | Estado |
| --- | --- | --- |
| Script con cinco casos, uno de ellos con AsyncStorage faltante | Automatizada | Ejecutada por Claude; los cinco dieron lo esperado |
| Abrir en Snack el enlace generado | Manual | Pendiente |
| Crear una app completa con la v2.2 | Manual | Pendiente |
| Evaluación por otro estudiante | Manual | Pendiente |

## Recomendaciones

Para la próxima prueba de portabilidad:

1. Usar la v2.2 con alguien que no haya visto el Skill y no darle ayuda. Si la necesita, anotar en qué paso.
2. Medir el tiempo con reloj, desde la instalación hasta abrir la app.
3. Completar las cinco pruebas de la guía en un teléfono y anotar modelo y SDK.
4. Elegir un negocio con precios, para comprobar la moneda y la región.
5. Usar nombres y teléfonos inventados, y revisar las capturas antes de publicarlas.
