# Lista de verificación
Registra cada resultado en assets/registro-pruebas.md, en la tabla de su tipo: automatizada o manual.

- Navegación: recorrer todas las pantallas y volver sin perder estado.
- Validación: entradas vacías, inválidas y largas; mensajes útiles.
- Persistencia: guardar, cerrar, reabrir y eliminar un registro.
- Recomendador: comprobar resultados distintos ante necesidades distintas y explicar reglas.
- Privacidad: no exponer claves, no pedir permisos innecesarios, usar datos ficticios.
- Dispositivo (manual): seguir references/pruebas-dispositivo.md en Expo Go; anotar versión, dispositivo y resultado real.
- Usabilidad: registrar hallazgos, gravedad 1–4, pasos, evidencia y corrección; aplicar SUS y heurísticas cuando corresponda.
- Distribución: guardar enlace Snack, comprobar acceso de terceros, publicar política de privacidad. Si se exige tienda, verificar cuenta, AAB firmado, ficha, pruebas cerradas y envío; documentar cualquier excepción docente.
- Portabilidad: otro equipo instala el Skill y crea una app mínima; registrar feedback y cambios. Anotar la versión del Skill, si hubo ayuda y en qué pasos, y el tiempo medido, no estimado.

- Regresión: en cada versión nueva, repetir todas las pruebas anteriores y abrir datos guardados por la versión previa.
- Pantalla baja: recorrer el formulario en un tamaño pequeño, como 320 × 600, con el teclado abierto.
- Lector de pantalla: comprobar que el nombre accesible no incluye símbolos de íconos.
- Explicaciones: si la app explica un resultado calculado, probar que el texto coincide con el cálculo en todas las combinaciones.
- SDK: anotar en cada prueba el SDK usado; repetir en el dispositivo si cambia.
- Dependencias (automatizada): ejecutar scripts/verificar-dependencias.js antes de abrir Snack.
- Región: revisar que precios, fechas y ejemplos de teléfono correspondan al país confirmado.
- Origen: marcar cada resultado como ejecutado, reportado o pendiente.
