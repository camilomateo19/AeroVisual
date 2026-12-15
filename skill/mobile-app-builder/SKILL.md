---
name: mobile-app-builder
description: Guía el descubrimiento, diseño, construcción, pruebas y publicación de aplicaciones móviles de negocios con React Native y Expo. Actívalo cuando se solicite crear o mejorar una app móvil; no para consultas generales ni landing pages.
---
# Desarrollo de aplicaciones móviles
Adaptación del flujo landing-negocio v2 del proyecto AeroVisual. Trabaja en español y no inventes evidencias, datos de negocio ni resultados de pruebas.

## 1. Descubrimiento
Pregunta solo lo que falte: negocio real, problema, público, propuesta de valor, ingresos, métrica de éxito, presupuesto y destino de distribución. Confirma restricciones de privacidad y datos disponibles. No solicites datos personales reales para pruebas.

## 2. Requisitos
Genera al menos ocho historias de usuario con criterios verificables usando assets/historia.md. Prioriza un MVP con cuatro o más pantallas, navegación, persistencia y función inteligente útil. Define alcance excluido y confirma el plan antes de programar.

## 3. Arquitectura y diseño
Entrega mapa de pantallas, prototipo de baja fidelidad, modelo de datos, flujo de navegación y decisiones técnicas. Por defecto usa React Native, Expo y almacenamiento local si no se necesita servidor. Define estados vacíos, errores, accesibilidad y diseño consistente. Explica si la función inteligente usa reglas o un modelo; no simules una API ni llames IA generativa a reglas. Si se usa un modelo externo, protege las claves en backend y confirma costos.

## 4. Construcción
Desarrolla por incrementos. Para Expo Snack entrega App.js completo y dependencias compatibles con el SDK elegido por el usuario; evita módulos nativos no soportados por Expo Go. Usa componentes reutilizables, nombres claros, validación de entradas y almacenamiento persistente con AsyncStorage. No uses claves en código cliente. Usa recursos propios o autorizados, fuentes locales o del sistema. Conserva lo que funciona al corregir. Entrega código, README y configuración reproducible. No inventes precios ni testimonios. Etiqueta contenido de ejemplo y contenido generado por IA cuando corresponda.

## 5. Pruebas
Consulta references/pruebas-publicacion.md. Ejecuta al menos cinco pruebas automatizadas o un plan manual con resultados reales: navegación, validación, persistencia tras reinicio, recomendador, casos límite y privacidad. Distingue ejecutado, reportado y pendiente. Registra errores del agente, pasos de reproducción, corrección y nueva prueba. No declares pruebas de dispositivo que no ejecutaste.

## 6. Publicación
Confirma destino autorizado: Expo Snack/Go para demostración o tienda. Prepara README, política de privacidad coherente con datos reales y URL pública, ficha e imágenes de tienda si aplica. Para Google Play usa compilación firmada AAB mediante EAS Build y envío autorizado, revisa requisitos de cuenta y prueba cerrada. Nunca afirmes que Snack equivale a publicación en tienda. No pagues ni publiques sin autorización. Documenta pendientes y limitaciones. Entrega repositorio con skill/ y app/, etiquetas de avances, bitácora y CHANGELOG. Pide a otro equipo probar el Skill sin ayuda y registra sus observaciones reales.

## 7. Control de calidad y mejoras v1.1

- Verifica la versión real del SDK en Expo Snack antes de instalar dependencias.
- Comprueba la persistencia, eliminación de registros y validación de formularios en un dispositivo físico.
- Registra las pruebas manuales indicando fecha, dispositivo, resultado y evidencia disponible.
- Revisa que las capturas no contengan datos personales antes de publicarlas.
- Verifica los enlaces públicos desde una ventana de incógnito.
- Recopila feedback de usuarios y clasifica los hallazgos por severidad antes de implementar mejoras.
- Conserva la trazabilidad de los cambios mediante commits y etiquetas en GitHub.
