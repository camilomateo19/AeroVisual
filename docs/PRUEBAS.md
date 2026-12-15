# Pruebas

Los resultados se clasifican en **ejecutado** (lo corrió Claude), **reportado** (lo informó una persona) y **pendiente**. Datos ficticios en todas las pruebas ejecutadas.

# Versión 1.1.0

Fecha: 15 de diciembre de 2026.

## Ejecutadas

| Prueba | Entorno | Resultado |
| --- | --- | --- |
| 59 pruebas automatizadas | SDK 58, entorno simulado | 59 aprobadas |
| Compilación para Android, iOS y web | SDK 58, 56 y 54 | Las nueve compilan |
| Recorrido completo a 390 × 844 | Chrome, SDK 58, 56 y 54 | Aprobado |
| Recorrido completo a 320 × 600 | Chrome, SDK 58 | Aprobado |

Las 59 son las 52 de la versión 1.0.0 y 7 nuevas. En las anteriores solo se actualizaron dos textos que cambiaron en la pantalla.

| Mejora | Prueba nueva |
| --- | --- |
| Navegación | El inicio explica los accesos y cada uno abre su pantalla |
| Asistente | Muestra el motivo, compara la alternativa y permite cambiar respuestas |
| Asistente | Explica por qué no hay alternativa |
| Asistente | En las 144 combinaciones, la explicación coincide con el cálculo |
| Asistente | Cada pregunta dice para qué sirve |
| Solicitud | Cinco obligatorios, dos opcionales y aviso de guardado local |
| Regresión | Una solicitud guardada con la 1.0.0 se ve y se puede agregar otra |

## Pendientes

La 1.1.0 no se ha probado en un teléfono ni con usuarios.

Dispositivo: __________ · Sistema: __________ · SDK: __________ · Fecha: __________

| N.º | Pasos en el teléfono | Resultado esperado | Resultado real |
| --- | --- | --- | --- |
| 1 | Abrir desde el QR de Snack con SDK 58 | Aparece el inicio con «Versión 1.1.0» | |
| 2 | Abrir Historial si tenías solicitudes de la 1.0.0 | Siguen ahí | |
| 3 | Asistente: inmobiliaria, vender, video, una vez | Video inmobiliario, 85 puntos, con motivo y alternativa | |
| 4 | Asistente: empresa, revisar, no estoy seguro, una vez | Inspecciones aéreas y explicación de por qué no hay alternativa | |
| 5 | Guardar con el formulario vacío | Mensajes bajo cada campo con * | |
| 6 | Tocar Detalle con el teclado abierto | El teclado no tapa el campo | |
| 7 | Guardar, cerrar Expo Go y reabrir el mismo Snack | La solicitud sigue en Historial | |
| 8 | Eliminar: primero Conservar, luego Eliminar | Solo se borra al confirmar | |
| 9 | Android: pulsar Atrás en la pregunta 2 | Vuelve a la pregunta 1 | |

# Versión 1.0.0

## Reportadas

| Prueba | Quién y dónde | Resultado |
| --- | --- | --- |
| Inicio, catálogo, asistente, guardado, historial, eliminación y validación | El estudiante, iPhone, Snack SDK 56 | Aprobadas; ver avance-2/Pruebas_dispositivo.md |
| Apertura desde Expo Go | El estudiante, iPhone, SDK 58 | Confirmada; ver BITACORA.md |
| Encuesta de validación | 17 respuestas: 16 iPhone y 1 Android | Promedio 4.67 de 5, ningún error reportado |

La encuesta recoge percepciones. No es una evaluación SUS ni demuestra que no haya defectos.

## Ejecutadas

### Compatibilidad

La misma `App.js` se compiló con tres SDK reales, sin cambios.

| SDK | React Native | Android | iOS | Web |
| --- | --- | --- | --- | --- |
| 58 (expo 58.1.3) | 0.88.2 | Compila | Compila | Compila y recorrido completo |
| 56 (expo 56.0.24) | 0.85.3 | Compila | Compila | Compila y recorrido completo |
| 54 (expo 54.0.38) | 0.81.5 | Compila | Compila | Compila y recorrido completo |

El recorrido web se hizo en Chrome a 390 × 844, y en SDK 58 también a 320 × 600. Cubre asistente, errores, guardado, recarga, detalle y eliminación. No hubo errores de JavaScript ni peticiones a otros servidores.

### Automatizadas: 52 de 52 aprobadas

Se ejecutan con `npm test` en SDK 58, en un entorno simulado.

| Área | Qué comprueba |
| --- | --- |
| Recomendador | Seis casos de control, 144 combinaciones, empates y respuestas incompletas |
| Validación | Vacíos, espacios, correos, teléfonos, fechas inexistentes o pasadas y longitudes |
| Persistencia | Guardar, releer, eliminar, reiniciar y datos dañados |
| Navegación | El formulario se conserva entre pestañas; botón Atrás de Android |
| Errores | Doble toque y fallo al guardar |

### Historias de usuario

| Historia | Evidencia automatizada o en navegador | En teléfono |
| --- | --- | --- |
| HU-01 Conocer AeroVisual | Aprobada | Pendiente |
| HU-02 Navegar | Aprobada; Atrás, simulado | Pendiente |
| HU-03 Catálogo | Aprobada | Pendiente |
| HU-04 Recomendación | Aprobada | Pendiente |
| HU-05 Explicación | Aprobada | Pendiente |
| HU-06 Crear solicitud | Aprobada | Pendiente |
| HU-07 Corregir errores | Aprobada | Pendiente |
| HU-08 Historial | Aprobada | Pendiente |
| HU-09 Eliminar | Aprobada | Pendiente |
| HU-10 Dónde están los datos | Aprobada | Pendiente |

La columna «En teléfono» refleja lo registrado al entregar la 1.0.0. Las pruebas reportadas después están en la tabla anterior.

# Pendientes generales

- Validar con usuarios si la 1.1.0 es más clara, preguntando el motivo de cada nota.
- Aplicar SUS, si el curso lo exige.
- Otro equipo usa el Skill mobile-app-builder v2.0 sin ayuda y registra sus observaciones.

## Validación en dispositivo físico – v1.1.0

**Fecha:** 15 de diciembre de 2026.

- Dispositivo: iPhone.
- Entorno: Expo Go.
- SDK: 58.
- Versión de AeroVisual: 1.1.0.
- Resultado: funcionamiento confirmado por el desarrollador.
- Estado en Expo Snack: 0 errores y 5 advertencias pendientes de revisión.
- Pruebas automatizadas: 59 aprobadas según el reporte de Claude.

La nueva versión incorpora mejoras de navegación, explicación de recomendaciones y claridad del formulario, a partir de los resultados de la validación con 17 participantes.

Queda pendiente verificar individualmente las pruebas de regresión, comprobar la nueva versión en Android y medir el impacto de las mejoras con usuarios externos.
