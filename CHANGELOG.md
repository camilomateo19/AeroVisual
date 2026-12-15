# Changelog

## 1.1.0 — 2026-12-15

Mejoras de claridad a partir de la validación de la 1.0.0 (17 respuestas, ningún error reportado). Son propuestas del proyecto, no correcciones de fallos señalados por usuarios.

### Cambiado

- **Navegación:** explicación bajo cada acceso del inicio, pasos que nombran las pestañas y título «Historial de solicitudes».
- **Asistente:** propósito de cada pregunta, frase con la respuesta que más influyó, comparación con la alternativa y aviso cuando no la hay. «Corregir» pasa a «Cambiar respuestas».
- **Solicitud:** obligatorios con *, aviso de guardado local al inicio, formatos visibles y botón «Guardar en este teléfono».

### Agregado

- Número de versión en la pantalla de inicio.
- 7 pruebas automatizadas; en total son 59.

### Corregido

- Etiqueta para lectores de pantalla en el acceso al historial. Lo detectó la revisión del código, no los usuarios.

### Sin cambios

- Reglas, puntajes, validaciones, diseño, datos guardados y dependencias.

## 1.0.0 — 2026-12-15

- Cinco pantallas con barra inferior propia.
- Catálogo de seis servicios, sin precios.
- Recomendador por reglas con explicación de puntajes.
- Formulario validado y guardado local con AsyncStorage.
- Historial con detalle y eliminación confirmada.
- 52 pruebas automatizadas.

## Pendiente

- Prueba de la 1.1.0 en teléfono con Expo Go SDK 58.
- Nueva validación con usuarios sobre la 1.1.0.
- Validación del Skill por otro equipo.
