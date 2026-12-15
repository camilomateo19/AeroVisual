# Bitácora

Errores reales encontrados durante el desarrollo, el 15 de diciembre de 2026.

| N.º | Error | Cómo se reproducía | Corrección | Nueva prueba |
| --- | --- | --- | --- | --- |
| 1 | El símbolo de los íconos formaba parte del nombre que leen los lectores de pantalla | Buscar la opción «Video» por su nombre accesible en la vista web: no aparecía | Etiqueta accesible explícita en botones, opciones y tarjetas | Aprobada en SDK 54, 56 y 58 |
| 2 | El campo perdía el foco al escribir en pantallas bajas, solo en web | Pantalla de 320 × 600, escribir la fecha: quedaba «25/1» | El cierre del teclado al desplazar se desactiva en web | Aprobada en 320 × 600 |
| 3 | Las pruebas no arrancaban en SDK 58 | Ejecutar `jest` sin `@react-native/jest-preset` | Paquete agregado a `devDependencies` | 52 de 52 aprobadas |
| 4 | Una prueba agotaba el tiempo en la primera ejecución tras instalar | `npm install` y `npm test` con caché fría: 51 de 52 | Límite de Jest ampliado de 5 a 30 s; la app no cambió | 52 de 52 aprobadas, dos veces con caché fría |

## Decisiones aprobadas

- Solo modo claro, formulario con siete campos y barra inferior propia.
- Recomendador basado en reglas.
- Versión de SDK comprobada, no supuesta. Ver docs/PRUEBAS.md.
- Entrega: miércoles 16 de diciembre de 2026.

## Uso de IA

El plan, el código, las pruebas y la documentación se generaron con Claude mediante el Skill mobile-app-builder, con decisiones aprobadas por el autor del proyecto.

## Incidencia adicional: incompatibilidad con Expo SDK

Fecha: 15 de diciembre de 2026.

- Problema: AeroVisual no abría directamente desde Expo Go.
- Detección: Expo Go mostraba un error de SDK incompatible.
- Causa: el proyecto utilizaba SDK 56 y Expo Go requería SDK 58.
- Corrección: actualización del proyecto en Expo Snack a SDK 58.
- Resultado: acceso directo desde Expo Go confirmado en iPhone.
- Pendiente: repetir las pruebas funcionales con SDK 58 y validar con usuarios externos.
