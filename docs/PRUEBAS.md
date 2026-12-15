# Pruebas

Fecha: 15 de diciembre de 2026. Datos ficticios en todas las pruebas.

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

## Pendientes

No se probó en un teléfono físico, en Expo Go ni dentro del sitio de Expo Snack. Completa esta tabla con resultados reales.

Dispositivo: __________ · Sistema: __________ · SDK de Expo Go: __________ · Fecha: __________

| N.º | Pasos en el teléfono | Resultado esperado | Resultado real |
| --- | --- | --- | --- |
| 1 | Abrir desde el QR de Snack | Aparece el inicio sin errores | |
| 2 | Tocar las cinco pestañas | Cada una abre su pantalla | |
| 3 | Asistente: inmobiliaria, vender, video, una vez | Video inmobiliario, 85 puntos | |
| 4 | Guardar con el formulario vacío | Mensajes bajo cada campo obligatorio | |
| 5 | Tocar Detalle con el teclado abierto | El teclado no tapa el campo | |
| 6 | Guardar una solicitud válida | «Solicitud AV-0001 guardada» | |
| 7 | Cerrar Expo Go por completo y reabrir el Snack | La solicitud sigue en Historial | |
| 8 | Eliminar: primero Conservar, luego Eliminar | Solo se borra al confirmar | |
| 9 | Android: pulsar Atrás en la pregunta 2 | Vuelve a la pregunta 1 | |

La prueba 7 debe hacerse abriendo el mismo Snack. Expo Go puede separar los datos de proyectos distintos.

### Usabilidad y portabilidad

- Cinco participantes crean una solicitud; registrar hallazgos con gravedad de 1 a 4 y aplicar SUS. **Pendiente.**
- Otro equipo usa el Skill mobile-app-builder sin ayuda; registrar observaciones. **Pendiente.**
