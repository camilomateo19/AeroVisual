---
name: mobile-app-builder
description: Guía el descubrimiento, diseño, construcción, pruebas, validación con usuarios y publicación de aplicaciones móviles de negocios con React Native y Expo. Actívalo cuando se solicite crear o mejorar una app móvil, o analizar feedback de usuarios para una nueva versión; no para consultas generales ni landing pages.
---
# Desarrollo de aplicaciones móviles
Versión 2.2. Adaptación del flujo landing-negocio v2 del proyecto AeroVisual. Trabaja en español y no inventes evidencias, datos de negocio, errores de usuarios ni resultados de pruebas.

## Antes de empezar: elige el recorrido
- **App nueva:** sigue las etapas 1 a 6.
- **Nueva versión de una app existente:** empieza por «Validación con usuarios y nueva versión», en la etapa 6, y vuelve a las etapas 4 y 5 solo para los cambios acordados.

## 1. Descubrimiento
Pregunta solo lo que falte: negocio real, problema, público, propuesta de valor, ingresos, métrica de éxito, presupuesto y destino de distribución. Confirma restricciones de privacidad y datos disponibles. No solicites datos personales reales para pruebas.

Pregunta siempre, en una sola pregunta, el **país, la moneda y la región** donde opera el negocio. No los deduzcas del idioma. Si el usuario no responde, propón un valor, márcalo como supuesto y pide confirmarlo antes de programar.

## 2. Requisitos
Genera al menos ocho historias de usuario con criterios verificables usando assets/historia.md. Prioriza un MVP con cuatro o más pantallas, navegación, persistencia y función inteligente útil. Define alcance excluido y confirma el plan antes de programar.

## 3. Arquitectura y diseño
Entrega mapa de pantallas, prototipo de baja fidelidad, modelo de datos, flujo de navegación y decisiones técnicas. Por defecto usa React Native, Expo y almacenamiento local si no se necesita servidor. Define estados vacíos, errores, accesibilidad y diseño consistente. Explica si la función inteligente usa reglas o un modelo; no simules una API ni llames IA generativa a reglas. Si se usa un modelo externo, protege las claves en backend y confirma costos.

Diseña la claridad desde la primera versión:
- **Navegación:** el título de cada pantalla coincide con la palabra de su pestaña. Cada acceso principal dice para quién es o qué ocurre al tocarlo.
- **Función inteligente:** explica para qué sirve cada pregunta, qué respuesta influyó más, cómo se compara la alternativa y por qué a veces no hay ninguna. La explicación se calcula desde el mismo resultado, no se escribe aparte.
- **Formularios:** marca los campos obligatorios y los opcionales, muestra el formato antes del error y di dónde quedan los datos antes de que el usuario escriba. El botón principal nombra lo que hace; si solo guarda en el teléfono, no digas «enviar».

## 4. Construcción
Desarrolla por incrementos. Para Expo Snack entrega App.js completo y dependencias compatibles; evita módulos nativos no soportados por Expo Go. Usa componentes reutilizables, nombres claros, validación de entradas y almacenamiento persistente con AsyncStorage. No uses claves en código cliente. Usa recursos propios o autorizados, fuentes locales o del sistema. Conserva lo que funciona al corregir. Entrega código, README y configuración reproducible. No inventes precios ni testimonios. Etiqueta contenido de ejemplo y contenido generado por IA cuando corresponda.

**Región.** Reúne en una sola constante `REGION` el país, la moneda, el formato regional, el ejemplo de teléfono y el formato de fecha. Toda la app toma de ahí los precios, fechas y ejemplos. Para Ecuador: `{ pais: 'Ecuador', moneda: 'USD', formato: 'es-EC', telefonoEjemplo: '0999999999', fecha: 'DD/MM/AAAA' }`. Si hay precios de ejemplo, etiquétalos; no los conviertas con un tipo de cambio supuesto.

**Control de entrega para Expo.** No entregues App.js hasta completar los cuatro pasos:
1. **SDK:** pregunta qué SDK muestra el Expo Go del usuario. El proyecto, Snack y Expo Go deben usar el mismo. Si no lo sabe, deja la compatibilidad como pendiente; no la des por hecha.
2. **Dependencias:** ejecuta `node scripts/verificar-dependencias.js App.js package.json --sdk <número>`. Compara los paquetes importados con los declarados y detecta un SDK distinto. Si no puedes ejecutarlo, haz la comparación a mano y dilo.
3. **Versiones:** usa las que fija Expo para ese SDK (`bundledNativeModules.json` o `npx expo install --check`). El script no comprueba esto.
4. **Enlace:** entrega primero el enlace que genera el script, que abre Snack con el SDK y las dependencias ya cargadas. Después entrega App.js y la lista de dependencias, por si el enlace falla.

Cuida también estos detalles:
- Da una etiqueta accesible explícita a los botones que llevan íconos.
- Muestra la versión de la app en pantalla para saber cuál evaluó cada usuario.

## 5. Pruebas
Consulta references/pruebas-publicacion.md. Ejecuta al menos cinco pruebas automatizadas o un plan manual con resultados reales: navegación, validación, persistencia tras reinicio, recomendador, casos límite y privacidad. Registra errores del agente, pasos de reproducción, corrección y nueva prueba.

Separa las pruebas por tipo, en dos tablas de assets/registro-pruebas.md:
- **Automatizadas:** las corre un programa, por ejemplo reglas, validación o sintaxis. Muestran que la lógica funciona en ese entorno.
- **Manuales:** las hace una persona que usa la app, por ejemplo teclado, gestos, cierre y reapertura. Indica si fue en la vista web de Snack o en un teléfono; no son equivalentes.

Nunca sumes ambos tipos ni escribas solo «pruebas aprobadas»: di cuántas, de qué tipo y dónde. Las automatizadas no sustituyen las manuales.

Para el teléfono, entrega la guía de references/pruebas-dispositivo.md con los datos de la app ya completados.

Clasifica cada resultado según quién lo obtuvo:
- **Ejecutado:** lo corrió el agente; indica entorno y versión.
- **Reportado:** lo informó una persona; indica quién, dispositivo, SDK y fecha.
- **Pendiente:** nadie lo ha comprobado.

No declares pruebas de dispositivo que no ejecutaste. Un resultado obtenido con una versión o un SDK no se traslada a otro.

## 6. Publicación
### Distribución
Confirma destino autorizado: Expo Snack/Go para demostración o tienda. Prepara README, política de privacidad coherente con datos reales y URL pública, ficha e imágenes de tienda si aplica. Para Google Play usa compilación firmada AAB mediante EAS Build y envío autorizado, revisa requisitos de cuenta y prueba cerrada. Nunca afirmes que Snack equivale a publicación en tienda. No pagues ni publiques sin autorización. Documenta pendientes y limitaciones. Entrega repositorio con skill/ y app/, etiquetas de avances, bitácora y CHANGELOG. Pide a otro equipo probar el Skill sin ayuda y registra sus observaciones reales.

Antes de compartir, verifica los enlaces públicos en una ventana de incógnito y revisa que las capturas no contengan datos personales.

### Validación con usuarios y nueva versión
Después de publicar o compartir la app, usa la evidencia real para preparar la versión siguiente. Consulta references/validacion-usuarios.md y registra los resultados con assets/hallazgos.md.

1. **Lee la evidencia completa** y recalcula totales y promedios antes de citarlos.
2. **Revisa el código y el repositorio actuales.** El usuario pudo cambiarlos desde la última entrega. Parte de esa versión, no de una copia anterior.
3. **Separa tres cosas:** hallazgo (lo que dice el dato), hipótesis (por qué pudo pasar) y mejora (lo que se propone). Una valoración de 4/5 no es un error reportado.
4. **Comprueba si lo pedido ya existe.** Si existe, la mejora es hacerlo más claro; dilo así en el CHANGELOG.
5. **Elige cambios puntuales.** Cada uno se vincula con un hallazgo. Conserva diseño, funciones, reglas, formato de datos y dependencias, salvo acuerdo.
6. **Ejecuta regresión:** todas las pruebas anteriores, pruebas nuevas para cada mejora y lectura de datos guardados por la versión anterior.
7. **Sube la versión** en código, configuración, README y CHANGELOG. Conserva el historial y las capturas anteriores.
8. **Entrega** el ZIP y una lista de archivos para reemplazar, agregar y dejar sin tocar.
9. **Deja pendiente la nueva validación.** Las pruebas técnicas muestran que el cambio funciona, no que los usuarios lo entiendan mejor.
