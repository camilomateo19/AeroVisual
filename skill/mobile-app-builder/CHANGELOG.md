# Changelog
## v1.0 — 2026-12-15
Adaptación de landing-negocio v2 a aplicaciones móviles: seis etapas, requisitos, navegación, persistencia, recomendador, pruebas y distribución. Añadidas referencia y plantilla. Pendiente de validar mediante AeroVisual y equipo par.

## v1.1 — 15 de diciembre de 2026

### Mejoras
- Verificación de compatibilidad con Expo SDK.
- Validación de pruebas en dispositivos físicos.
- Registro de resultados y evidencias.
- Protección de datos personales en capturas.
- Verificación de enlaces públicos.
- Clasificación del feedback por severidad.
- Trazabilidad de cambios en GitHub.

### Motivo
Incorporar los aprendizajes obtenidos durante el desarrollo y las pruebas de AeroVisual v1.0.0.

### Pendientes
Validación con usuarios externos y prueba de portabilidad.

## v2.0 — 15 de diciembre de 2026

### Agregado
- Etapa 7: validación con usuarios y nueva versión.
- Recorrido inicial para distinguir una app nueva de una actualización.
- Referencia `references/validacion-usuarios.md` y plantilla `assets/hallazgos.md`.
- Criterios de claridad para navegación, función inteligente y formularios en la etapa 3.
- Pruebas de regresión, pantalla baja, lector de pantalla y explicaciones.

### Cambiado
- Las recomendaciones de la sección 7 de la v1.1 se integraron en las etapas 4, 5, 6 y 7.
- Los resultados se clasifican en ejecutado, reportado o pendiente.
- La severidad se reserva para problemas reportados u observados; la prioridad es una decisión del proyecto.
- La descripción también activa el Skill al analizar feedback.

### De dónde sale cada aprendizaje
- **Del informe de validación (17 respuestas):** separar hallazgos de hipótesis, no confundir una nota de 4/5 con un error y declarar los límites de la muestra (16 iPhone y 1 Android).
- **De revisar el cuestionario:** preguntar el motivo de cada nota, porque el informe no lo recoge. Es una propuesta, no un pedido de los participantes.
- **Del desarrollo:** igualar el SDK de Snack y Expo Go, agregar las dependencias en Snack, etiquetar los íconos y probar pantallas bajas.
- **De preparar la v1.1.0:** partir del repositorio actual y comprobar si lo pedido ya existe.

### Pendiente
- Prueba de portabilidad: otro equipo debe usar esta versión sin ayuda.

## v2.1 — 15 de diciembre de 2026

### Cambiado
- El Skill vuelve a tener las seis etapas originales, como exige la rúbrica del curso.
- La etapa 7 de la v2.0 pasa a ser el apartado «Validación con usuarios y nueva versión» de la etapa 6. Conserva sus nueve pasos.
- La etapa 6 se divide en dos apartados: distribución, y validación con usuarios y nueva versión.
- La guía para elegir entre app nueva y actualización ya no lleva número, para que no parezca otra etapa.

### Sin cambios
- Etapas 1 a 5, referencias, plantillas y aprendizajes de la validación.

### Pendiente
- Prueba de portabilidad: otro equipo debe usar esta versión sin ayuda.
