# Documentación técnica

## Arquitectura

`App.js` contiene toda la app en ocho secciones numeradas. La lógica son funciones puras, separadas de la interfaz, y por eso se prueba sin teléfono.

```
Pantallas + barra inferior
        ↕
Estado central (componente Aplicacion)
        ↕
Recomendador · Validación · Almacenamiento
                                 ↕
                         AsyncStorage (teléfono)
```

| Función | Responsabilidad |
| --- | --- |
| `recomendar(respuestas)` | Evalúa las reglas; devuelve principal, alternativa y motivos |
| `explicarResultado(resultado)` | Redacta el motivo principal y la comparación a partir del resultado; no cambia puntajes |
| `validarSolicitud(borrador, hoy)` | Devuelve un mensaje por campo inválido |
| `cargarDatos()` / `guardarDatos()` | Lee y escribe en AsyncStorage |
| `agregarSolicitud()` / `quitarSolicitud()` | Calculan los nuevos datos sin modificar los anteriores |

## Dependencias

| Paquete | Para qué |
| --- | --- |
| `@react-native-async-storage/async-storage` | Guardar las solicitudes en el teléfono |
| `react-native-safe-area-context` | Respetar la cámara, los bordes y los gestos del sistema |
| `@expo/vector-icons` | Íconos, sin imágenes externas |

`expo-font` figura en `package.json` porque `@expo/vector-icons` la necesita. Los paquetes de `devDependencies` son solo para las pruebas.

## Recomendador basado en reglas

Es un sistema experto: no aprende, no usa modelos externos y no es IA generativa.

1. Cada respuesta suma puntos a uno o más servicios.
2. Gana el servicio con mayor suma.
3. En caso de empate, gana el que tenga más puntos en la regla del objetivo.
4. El segundo lugar aparece como alternativa si llega a 40 puntos.

| Objetivo | Principal (+50) | Secundario |
| --- | --- | --- |
| Vender o alquilar un inmueble | Video inmobiliario | Fotografía aérea +40 |
| Promocionar un negocio o marca | Producción audiovisual comercial | Fotografía aérea +40 |
| Registrar un evento | Cobertura aérea de eventos | Fotografía aérea +20 |
| Revisar un techo, estructura o terreno | Inspecciones aéreas | Seguimiento de proyectos +20 |
| Documentar el avance de una obra | Seguimiento de proyectos | Inspecciones aéreas +20 |
| Tener imágenes aéreas de un lugar | Fotografía aérea | Producción comercial +40 |

| Respuesta | Puntos |
| --- | --- |
| Formato: fotos | Fotografía +25 |
| Formato: video | Video inmobiliario +25, Producción +25 |
| Formato: fotos y video | Fotografía +10, Video inmobiliario +10, Producción +10 |
| Perfil: inmobiliaria | Video inmobiliario +10, Seguimiento +10, Fotografía +5 |
| Perfil: empresa | Producción +10, Inspecciones +10 |
| Perfil: particular | Fotografía +10, Eventos +10 |
| Frecuencia: periódica | Seguimiento +20, Inspecciones +10 |

**Ejemplo.** Inmobiliaria + vender + video + una vez: Video inmobiliario = 50 + 25 + 10 = **85**. Fotografía aérea = 40 + 5 = **45**, y aparece como alternativa.

Para cambiar una regla, edita los valores de `puntos` en la constante `PREGUNTAS` y actualiza los casos de control en `__tests__/logica.test.js`.

## Modelo de datos

Una sola clave de AsyncStorage, `@aerovisual/datos`:

```json
{
  "version": 1,
  "siguienteNumero": 2,
  "solicitudes": [
    {
      "id": "AV-0001",
      "servicioId": "video-inmobiliario",
      "nombre": "Persona de ejemplo",
      "correo": "ejemplo@example.com",
      "telefono": "",
      "sector": "Sector de ejemplo",
      "fechaTentativa": "",
      "detalle": "Texto de ejemplo para la solicitud.",
      "origen": "asistente",
      "creadaEn": "2026-12-15T15:00:00.000Z"
    }
  ]
}
```

| Campo | Regla |
| --- | --- |
| servicioId | Obligatorio, uno de los seis servicios |
| nombre | Obligatorio, de 2 a 60 caracteres |
| correo | Obligatorio, formato nombre@dominio.com |
| telefono | Opcional, de 7 a 15 dígitos |
| sector | Obligatorio, de 3 a 80 caracteres |
| fechaTentativa | Opcional, DD/MM/AAAA, existente y no pasada |
| detalle | Obligatorio, de 10 a 500 caracteres |
| origen | Automático: `catalogo`, `asistente` o `directo` |

## Comportamientos importantes

- **Guardado:** primero se escribe en el teléfono y después cambia la pantalla. Si falla, el formulario conserva los datos.
- **Doble toque:** un bloqueo evita crear dos registros.
- **Datos dañados:** la app avisa, no los borra y bloquea nuevos guardados hasta que el usuario decida.
- **Números:** un número eliminado no se reutiliza.
- **Botón Atrás de Android:** retrocede una pregunta, luego va al inicio y luego sale.
- **Al cerrar la app:** se conserva lo guardado. El formulario a medias y las respuestas del asistente se pierden.

## Cambios de la versión 1.1.0

- Cada pregunta de `PREGUNTAS` tiene un texto `ayuda` que explica para qué sirve.
- `explicarResultado` usa los motivos y puntajes ya calculados. Las reglas y el orden no cambian.
- La clave y el formato de AsyncStorage son los mismos: las solicitudes de la 1.0.0 se siguen leyendo.
- No hay dependencias nuevas.

## Decisiones

| Decisión | Motivo |
| --- | --- |
| Barra inferior propia | Cinco pantallas no justifican otra librería |
| Ventana de confirmación propia | `Alert` de React Native no funciona en la vista web de Snack |
| Fecha escrita con barras automáticas | Evita una dependencia de calendario |
| Solo modo claro | Decisión aprobada para reducir pruebas |
