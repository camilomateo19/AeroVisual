# Avance 3: de la validación a la versión 1.1.0

Fuente: [Informe_validacion_AeroVisual.pdf](../Informe_validacion_AeroVisual.pdf), 15 de diciembre de 2026. Versión evaluada: 1.0.0.

## Hallazgos reales

| Pregunta | 3/5 | 4/5 | 5/5 | Puntos | Promedio |
| --- | --- | --- | --- | --- | --- |
| Facilidad de navegación | 1 | 4 | 12 | 79 de 85 | 4.65 |
| Utilidad del asistente | 0 | 6 | 11 | 79 de 85 | 4.65 |
| Facilidad de cotización | 0 | 5 | 12 | 80 de 85 | 4.71 |
| **Total** | 1 | 15 | 35 | 238 de 255 | 4.67 |

- Los cálculos del informe se repitieron y coinciden.
- Errores o dificultades reportados: **ninguno**.
- Dispositivos: 16 iPhone y 1 Android.

**Lo que los datos no dicen.** El cuestionario no preguntó el motivo de cada nota. No se sabe qué le faltó a quien puso 3 o 4. Las causas de la tabla siguiente son hipótesis.

## Mejoras propuestas y aplicadas

La prioridad es una decisión del proyecto, no una gravedad reportada.

| ID | Hallazgo | Hipótesis | Qué tenía la 1.0.0 | Mejora en la 1.1.0 |
| --- | --- | --- | --- | --- |
| H-01 · Media | Navegación: una nota de 3 y cuatro de 4 | Los accesos no explican cuándo usar cada uno | Dos botones sin explicación; la pestaña Historial abría «Mis solicitudes» | Texto bajo cada acceso; pasos que nombran las pestañas; título «Historial de solicitudes»; el asistente muestra su nombre |
| H-02 · Baja | Asistente: seis notas de 4 | Los puntos no bastan para entender el motivo | Motivos con puntos y total | Frase con la respuesta que más influyó; propósito de cada pregunta; comparación con la alternativa o razón de que no haya |
| H-03 · Baja | Cotización: cinco notas de 4 | No queda claro qué es obligatorio ni dónde queda la solicitud | Opcionales marcados; aviso de guardado al final | Obligatorios con *; aviso al inicio; formatos antes del error; botón «Guardar en este teléfono» |
| H-04 | Ningún error reportado | No aplica | 52 pruebas | Regresión completa: 59 pruebas |

## Hallazgo propio, no reportado por usuarios

Al revisar el código se vio que el acceso al historial del inicio no tenía etiqueta para lectores de pantalla, el mismo tipo de problema del error 1 de la bitácora. Se corrigió.

## Lo que no cambió

Colores, estructura, cinco pestañas, reglas y puntajes, validaciones, formato de los datos guardados y dependencias.

## Pendiente

- Probar la 1.1.0 en iPhone y Android con Expo Go.
- Preguntar a los usuarios si la 1.1.0 les resulta más clara. Aún no hay evidencia de que lo sea.
- Conseguir más participantes con Android.
