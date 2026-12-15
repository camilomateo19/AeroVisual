/**
 * AeroVisual · Una perspectiva diferente
 * Aplicación móvil para elegir un servicio audiovisual con drones y preparar
 * una solicitud de cotización que se guarda SOLO en este dispositivo.
 *
 * Contenido del archivo:
 *   1. Tema visual
 *   2. Catálogo de servicios
 *   3. Recomendador basado en reglas
 *   4. Validación del formulario
 *   5. Almacenamiento local (AsyncStorage)
 *   6. Componentes reutilizables
 *   7. Pantallas
 *   8. Navegación y estado central
 *
 * Versión 1.1.0: mejoras de claridad en la navegación, el asistente y el
 * formulario. Las reglas, las validaciones y los datos guardados no cambian.
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  BackHandler,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export const VERSION = '1.1.0';

/* ------------------------------------------------------------------ */
/* 1. Tema visual                                                      */
/* ------------------------------------------------------------------ */

const C = {
  azul: '#2563EB',
  azulOscuro: '#1D4ED8',
  azulSuave: '#EFF5FF',
  azulBorde: '#BFD3FB',
  fondo: '#FFFFFF',
  superficie: '#F6F8FB',
  borde: '#DCE2EA',
  bordeCampo: '#8793A5',
  texto: '#131C2B',
  textoSuave: '#526074',
  error: '#B42318',
  errorFondo: '#FEF3F2',
  exito: '#137A45',
};

/* ------------------------------------------------------------------ */
/* 2. Catálogo de servicios                                            */
/*    Descripciones generales. No incluye precios ni datos comerciales. */
/* ------------------------------------------------------------------ */

export const SERVICIOS = [
  {
    id: 'fotografia-aerea',
    nombre: 'Fotografía aérea',
    icono: 'camera-outline',
    resumen: 'Imágenes fijas tomadas desde el aire.',
    sirve: 'Mostrar la ubicación, el entorno o la dimensión de un lugar en fotos.',
    para: 'Particulares, inmobiliarias y empresas.',
    guia: 'Cuenta qué lugar quieres fotografiar y para qué usarás las imágenes.',
  },
  {
    id: 'video-inmobiliario',
    nombre: 'Video inmobiliario',
    icono: 'home-outline',
    resumen: 'Video aéreo para presentar una propiedad.',
    sirve: 'Apoyar la venta o el alquiler mostrando el inmueble y lo que lo rodea.',
    para: 'Inmobiliarias y propietarios.',
    guia: 'Indica el tipo de inmueble, su tamaño aproximado y qué quieres destacar.',
  },
  {
    id: 'produccion-comercial',
    nombre: 'Producción audiovisual comercial',
    icono: 'videocam-outline',
    resumen: 'Piezas audiovisuales para un negocio o una marca.',
    sirve: 'Promocionar productos, servicios o espacios con tomas aéreas.',
    para: 'Empresas y negocios.',
    guia: 'Describe qué quieres promocionar y dónde publicarás el material.',
  },
  {
    id: 'cobertura-eventos',
    nombre: 'Cobertura aérea de eventos',
    icono: 'calendar-outline',
    resumen: 'Registro de un evento desde el aire.',
    sirve: 'Captar el ambiente, la asistencia y el lugar donde ocurre.',
    para: 'Particulares, empresas y organizadores.',
    guia: 'Indica el tipo de evento, la duración y si es al aire libre.',
  },
  {
    id: 'inspecciones-aereas',
    nombre: 'Inspecciones aéreas',
    icono: 'scan-outline',
    resumen: 'Revisión visual de zonas de difícil acceso.',
    sirve: 'Observar techos, fachadas, estructuras o terrenos desde el aire.',
    para: 'Empresas, administradores y propietarios.',
    guia: 'Describe qué hay que revisar y qué te preocupa encontrar.',
  },
  {
    id: 'seguimiento-proyectos',
    nombre: 'Seguimiento de proyectos inmobiliarios',
    icono: 'business-outline',
    resumen: 'Registro periódico del avance de una obra.',
    sirve: 'Comparar el estado de un proyecto en distintas fechas.',
    para: 'Inmobiliarias, constructoras y promotores.',
    guia: 'Indica la etapa de la obra y cada cuánto necesitas un registro.',
  },
];

export const buscarServicio = (id) => SERVICIOS.find((s) => s.id === id) || null;

/* ------------------------------------------------------------------ */
/* 3. Recomendador basado en reglas                                    */
/*    Sistema experto: cada respuesta suma puntos a uno o más servicios.*/
/*    No aprende, no usa modelos externos y no es IA generativa.        */
/* ------------------------------------------------------------------ */

export const PREGUNTAS = [
  {
    id: 'perfil',
    etiqueta: 'Perfil',
    titulo: '¿Quién necesita el servicio?',
    ayuda: 'Ajusta un poco el resultado según tu caso.',
    opciones: [
      {
        id: 'inmobiliaria',
        texto: 'Una inmobiliaria',
        puntos: { 'video-inmobiliario': 10, 'seguimiento-proyectos': 10, 'fotografia-aerea': 5 },
      },
      {
        id: 'empresa',
        texto: 'Una empresa o negocio',
        puntos: { 'produccion-comercial': 10, 'inspecciones-aereas': 10 },
      },
      {
        id: 'particular',
        texto: 'Una persona particular',
        puntos: { 'fotografia-aerea': 10, 'cobertura-eventos': 10 },
      },
    ],
  },
  {
    id: 'objetivo',
    etiqueta: 'Objetivo',
    titulo: '¿Qué quieres lograr?',
    ayuda: 'Es la respuesta que más influye en la recomendación.',
    opciones: [
      {
        id: 'vender',
        texto: 'Vender o alquilar un inmueble',
        puntos: { 'video-inmobiliario': 50, 'fotografia-aerea': 40 },
      },
      {
        id: 'promocionar',
        texto: 'Promocionar un negocio o marca',
        puntos: { 'produccion-comercial': 50, 'fotografia-aerea': 40 },
      },
      {
        id: 'evento',
        texto: 'Registrar un evento',
        puntos: { 'cobertura-eventos': 50, 'fotografia-aerea': 20 },
      },
      {
        id: 'revisar',
        texto: 'Revisar un techo, estructura o terreno',
        puntos: { 'inspecciones-aereas': 50, 'seguimiento-proyectos': 20 },
      },
      {
        id: 'avance',
        texto: 'Documentar el avance de una obra',
        puntos: { 'seguimiento-proyectos': 50, 'inspecciones-aereas': 20 },
      },
      {
        id: 'imagenes',
        texto: 'Tener imágenes aéreas de un lugar',
        puntos: { 'fotografia-aerea': 50, 'produccion-comercial': 40 },
      },
    ],
  },
  {
    id: 'formato',
    etiqueta: 'Formato',
    titulo: '¿Qué formato prefieres?',
    ayuda: 'Acerca el resultado a fotos o a video. Si no lo sabes, no afecta.',
    opciones: [
      { id: 'fotos', texto: 'Fotos', puntos: { 'fotografia-aerea': 25 } },
      {
        id: 'video',
        texto: 'Video',
        puntos: { 'video-inmobiliario': 25, 'produccion-comercial': 25 },
      },
      {
        id: 'ambos',
        texto: 'Fotos y video',
        puntos: { 'fotografia-aerea': 10, 'video-inmobiliario': 10, 'produccion-comercial': 10 },
      },
      { id: 'no-seguro', texto: 'No estoy seguro', puntos: {} },
    ],
  },
  {
    id: 'frecuencia',
    etiqueta: 'Frecuencia',
    titulo: '¿Con qué frecuencia lo necesitas?',
    ayuda: 'Si es periódica, favorece el seguimiento de proyectos y las inspecciones.',
    opciones: [
      { id: 'una-vez', texto: 'Una sola vez', puntos: {} },
      {
        id: 'periodica',
        texto: 'De forma periódica',
        puntos: { 'seguimiento-proyectos': 20, 'inspecciones-aereas': 10 },
      },
    ],
  },
];

/** El segundo lugar se muestra como alternativa solo desde este puntaje. */
export const PUNTAJE_MINIMO_ALTERNATIVA = 40;

/**
 * Evalúa las reglas. Devuelve null si falta alguna respuesta.
 * Empate: gana el servicio con más puntos en la regla del objetivo.
 */
export function recomendar(respuestas) {
  const elegidas = PREGUNTAS.map((pregunta) => ({
    pregunta,
    opcion: pregunta.opciones.find((o) => o.id === respuestas[pregunta.id]),
  }));
  if (elegidas.some((e) => !e.opcion)) return null;

  const puntosObjetivo = elegidas.find((e) => e.pregunta.id === 'objetivo').opcion.puntos;

  const resultados = SERVICIOS.map((servicio, orden) => {
    const motivos = elegidas
      .filter((e) => e.opcion.puntos[servicio.id] > 0)
      .map((e) => ({
        etiqueta: e.pregunta.etiqueta,
        texto: e.opcion.texto,
        puntos: e.opcion.puntos[servicio.id],
      }))
      .sort((a, b) => b.puntos - a.puntos);
    return {
      servicio,
      orden,
      motivos,
      puntaje: motivos.reduce((suma, m) => suma + m.puntos, 0),
      objetivo: puntosObjetivo[servicio.id] || 0,
    };
  }).sort((a, b) => b.puntaje - a.puntaje || b.objetivo - a.objetivo || a.orden - b.orden);

  const [principal, segundo] = resultados;
  return {
    principal,
    alternativa: segundo.puntaje >= PUNTAJE_MINIMO_ALTERNATIVA ? segundo : null,
  };
}

const enMinuscula = (texto) => texto.charAt(0).toLowerCase() + texto.slice(1);

/**
 * Explica el resultado en palabras. Solo describe lo que calcularon las reglas:
 * no cambia el puntaje ni el orden.
 */
export function explicarResultado({ principal, alternativa }) {
  const [decisivo] = principal.motivos;
  const resumen = `Lo que más influyó fue tu ${enMinuscula(decisivo.etiqueta)}: ${enMinuscula(decisivo.texto)}.`;
  if (!alternativa) {
    return {
      resumen,
      comparacion: `No hay una alternativa porque ningún otro servicio llegó a ${PUNTAJE_MINIMO_ALTERNATIVA} puntos.`,
    };
  }
  const diferencia = principal.puntaje - alternativa.puntaje;
  const coincide = alternativa.motivos
    .map((m) => `${enMinuscula(m.etiqueta)} (${enMinuscula(m.texto)})`)
    .join(', ');
  return {
    resumen,
    comparacion:
      diferencia === 0
        ? `Empató en puntos. Va segunda porque responde menos a tu objetivo. Coincide con: ${coincide}.`
        : `Sumó ${diferencia} puntos menos. Coincide con: ${coincide}.`,
  };
}

/* ------------------------------------------------------------------ */
/* 4. Validación del formulario                                        */
/* ------------------------------------------------------------------ */

export const BORRADOR_VACIO = {
  servicioId: '',
  nombre: '',
  correo: '',
  telefono: '',
  sector: '',
  fechaTentativa: '',
  detalle: '',
  origen: 'directo',
};

const LIMITES = { nombre: 60, correo: 100, telefono: 20, sector: 80, detalle: 500 };
const ORDEN_CAMPOS = [
  'servicioId',
  'nombre',
  'correo',
  'telefono',
  'sector',
  'fechaTentativa',
  'detalle',
];

const dosDigitos = (n) => String(n).padStart(2, '0');

/** Inserta las barras mientras se escribe: 25122026 -> 25/12/2026 */
export function formatearFechaEscrita(texto) {
  const d = texto.replace(/\D/g, '').slice(0, 8);
  if (d.length <= 2) return d;
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
}

/** Devuelve un objeto { campo: mensaje }. Vacío significa que todo es válido. */
export function validarSolicitud(borrador, hoy = new Date()) {
  const e = {};
  const nombre = borrador.nombre.trim();
  const correo = borrador.correo.trim();
  const telefono = borrador.telefono.trim();
  const sector = borrador.sector.trim();
  const fecha = borrador.fechaTentativa.trim();
  const detalle = borrador.detalle.trim();

  if (!buscarServicio(borrador.servicioId)) e.servicioId = 'Elige un servicio.';

  if (!nombre) e.nombre = 'Escribe tu nombre.';
  else if (nombre.length < 2) e.nombre = 'Escribe al menos 2 caracteres.';
  else if (nombre.length > LIMITES.nombre) e.nombre = `Usa hasta ${LIMITES.nombre} caracteres.`;

  if (!correo) e.correo = 'Escribe tu correo.';
  else if (correo.length > LIMITES.correo) e.correo = `Usa hasta ${LIMITES.correo} caracteres.`;
  else if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/.test(correo))
    e.correo = 'Usa el formato nombre@dominio.com.';

  if (telefono) {
    const digitos = telefono.replace(/\D/g, '').length;
    if (!/^\+?[\d\s-]+$/.test(telefono) || digitos < 7 || digitos > 15)
      e.telefono = 'Usa de 7 a 15 dígitos, por ejemplo 0999999999.';
  }

  if (!sector) e.sector = 'Escribe el sector o la dirección de referencia.';
  else if (sector.length < 3) e.sector = 'Escribe al menos 3 caracteres.';
  else if (sector.length > LIMITES.sector) e.sector = `Usa hasta ${LIMITES.sector} caracteres.`;

  if (fecha) {
    const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(fecha);
    if (!partes) e.fechaTentativa = 'Usa el formato DD/MM/AAAA.';
    else {
      const [dia, mes, anio] = partes.slice(1).map(Number);
      const f = new Date(anio, mes - 1, dia);
      const existe = f.getFullYear() === anio && f.getMonth() === mes - 1 && f.getDate() === dia;
      const inicioDeHoy = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
      if (!existe) e.fechaTentativa = 'Esa fecha no existe. Revisa el día y el mes.';
      else if (f < inicioDeHoy) e.fechaTentativa = 'Elige una fecha de hoy en adelante.';
    }
  }

  if (!detalle) e.detalle = 'Describe lo que necesitas.';
  else if (detalle.length < 10) e.detalle = 'Escribe al menos 10 caracteres.';
  else if (detalle.length > LIMITES.detalle) e.detalle = `Usa hasta ${LIMITES.detalle} caracteres.`;

  return e;
}

/* ------------------------------------------------------------------ */
/* 5. Almacenamiento local                                             */
/* ------------------------------------------------------------------ */

export const CLAVE = '@aerovisual/datos';
export const DATOS_VACIOS = { version: 1, siguienteNumero: 1, solicitudes: [] };

/** Lee los datos. Lanza un error si existen pero no se pueden interpretar. */
export async function cargarDatos(almacen = AsyncStorage) {
  const texto = await almacen.getItem(CLAVE);
  if (texto === null || texto === undefined) return DATOS_VACIOS;
  const datos = JSON.parse(texto);
  const valido =
    datos &&
    datos.version === 1 &&
    Number.isInteger(datos.siguienteNumero) &&
    Array.isArray(datos.solicitudes) &&
    datos.solicitudes.every((s) => s && typeof s.id === 'string');
  if (!valido) throw new Error('Formato de datos no reconocido');
  return datos;
}

export async function guardarDatos(datos, almacen = AsyncStorage) {
  await almacen.setItem(CLAVE, JSON.stringify(datos));
}

/** Crea el registro sin modificar los datos recibidos. */
export function agregarSolicitud(datos, borrador, ahora = new Date()) {
  const solicitud = {
    id: `AV-${String(datos.siguienteNumero).padStart(4, '0')}`,
    servicioId: borrador.servicioId,
    nombre: borrador.nombre.trim(),
    correo: borrador.correo.trim(),
    telefono: borrador.telefono.trim(),
    sector: borrador.sector.trim(),
    fechaTentativa: borrador.fechaTentativa.trim(),
    detalle: borrador.detalle.trim(),
    origen: borrador.origen,
    creadaEn: ahora.toISOString(),
  };
  return {
    solicitud,
    datos: {
      ...datos,
      siguienteNumero: datos.siguienteNumero + 1,
      solicitudes: [solicitud, ...datos.solicitudes], // la más nueva primero
    },
  };
}

export function quitarSolicitud(datos, id) {
  return { ...datos, solicitudes: datos.solicitudes.filter((s) => s.id !== id) };
}

function formatearMomento(iso) {
  const f = new Date(iso);
  if (Number.isNaN(f.getTime())) return 'Fecha no disponible';
  return (
    `${dosDigitos(f.getDate())}/${dosDigitos(f.getMonth() + 1)}/${f.getFullYear()}, ` +
    `${dosDigitos(f.getHours())}:${dosDigitos(f.getMinutes())}`
  );
}

/* ------------------------------------------------------------------ */
/* 6. Componentes reutilizables                                        */
/* ------------------------------------------------------------------ */

function Boton({ titulo, onPress, variante = 'primario', icono, deshabilitado, style }) {
  const colorTexto =
    variante === 'primario' || variante === 'peligro'
      ? '#FFFFFF'
      : variante === 'peligroSuave'
        ? C.error
        : C.azulOscuro;
  return (
    <Pressable
      onPress={onPress}
      disabled={deshabilitado}
      accessibilityRole="button"
      accessibilityLabel={titulo}
      aria-disabled={!!deshabilitado}
      style={({ pressed }) => [
        s.boton,
        s[`boton_${variante}`],
        pressed && s.presionado,
        deshabilitado && s.deshabilitado,
        style,
      ]}
    >
      {icono ? <Ionicons name={icono} size={20} color={colorTexto} /> : null}
      <Text style={[s.botonTexto, { color: colorTexto }]}>{titulo}</Text>
    </Pressable>
  );
}

function Aviso({ texto, tipo = 'info', children }) {
  const esError = tipo === 'error';
  return (
    <View
      style={[s.aviso, esError && s.avisoError]}
      accessibilityRole={esError ? 'alert' : undefined}
    >
      <Ionicons
        name={esError ? 'alert-circle-outline' : 'phone-portrait-outline'}
        size={20}
        color={esError ? C.error : C.azulOscuro}
      />
      <View style={s.flex}>
        <Text style={s.avisoTexto}>{texto}</Text>
        {children}
      </View>
    </View>
  );
}

function Encabezado({ titulo, texto }) {
  return (
    <View style={s.encabezado}>
      <Text style={s.titulo} accessibilityRole="header">
        {titulo}
      </Text>
      {texto ? <Text style={s.parrafo}>{texto}</Text> : null}
    </View>
  );
}

function MensajeError({ texto }) {
  if (!texto) return null;
  return (
    <View style={s.filaError}>
      <Ionicons name="alert-circle" size={16} color={C.error} />
      <Text style={s.textoError}>{texto}</Text>
    </View>
  );
}

/** Asterisco visible. El lector de pantalla ya recibe «obligatorio» en la etiqueta. */
function MarcaObligatorio() {
  return <Text style={s.obligatorio}> *</Text>;
}

function Campo({ etiqueta, opcional, error, ayuda, onLayout, multiline, contador, ...entrada }) {
  const [enfocado, setEnfocado] = useState(false);
  return (
    <View style={s.campo} onLayout={onLayout}>
      <Text style={s.etiqueta}>
        {etiqueta}
        {opcional ? <Text style={s.opcional}> (opcional)</Text> : <MarcaObligatorio />}
      </Text>
      <TextInput
        {...entrada}
        multiline={multiline}
        accessibilityLabel={
          etiqueta + (opcional ? ', opcional' : ', obligatorio') + (error ? `. Error: ${error}` : '')
        }
        placeholderTextColor={C.textoSuave}
        onFocus={() => setEnfocado(true)}
        onBlur={() => setEnfocado(false)}
        style={[
          s.entrada,
          multiline && s.entradaMultilinea,
          enfocado && s.entradaEnfocada,
          error && s.entradaError,
        ]}
      />
      <MensajeError texto={error} />
      {ayuda || contador ? (
        <View style={s.filaAyuda}>
          <Text style={[s.ayuda, s.flex]}>{ayuda}</Text>
          {contador ? <Text style={s.ayuda}>{contador}</Text> : null}
        </View>
      ) : null}
    </View>
  );
}

function OpcionRadio({ texto, seleccionada, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityLabel={texto}
      aria-checked={seleccionada}
      style={({ pressed }) => [
        s.opcion,
        seleccionada && s.opcionActiva,
        pressed && s.presionado,
      ]}
    >
      <Ionicons
        name={seleccionada ? 'radio-button-on' : 'radio-button-off'}
        size={22}
        color={seleccionada ? C.azul : C.bordeCampo}
      />
      <Text style={[s.opcionTexto, seleccionada && s.opcionTextoActivo]}>{texto}</Text>
    </Pressable>
  );
}

/** Hoja inferior. Funciona igual en Android, iOS y la vista web de Snack. */
function Hoja({ visible, titulo, onCerrar, children }) {
  const margenes = useSafeAreaInsets();
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCerrar}
      statusBarTranslucent
      navigationBarTranslucent
    >
      <View style={s.velo}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onCerrar}
          accessibilityRole="button"
          accessibilityLabel="Cerrar ventana"
        />
        <View
          style={[
            s.hoja,
            { paddingBottom: Math.max(margenes.bottom, 16) + 8, marginTop: margenes.top + 24 },
          ]}
        >
          <View style={s.hojaCabecera}>
            <Text style={[s.subtitulo, s.flex]} accessibilityRole="header">
              {titulo}
            </Text>
            <Pressable
              onPress={onCerrar}
              accessibilityRole="button"
              accessibilityLabel="Cerrar"
              style={s.botonIcono}
            >
              <Ionicons name="close" size={24} color={C.texto} />
            </Pressable>
          </View>
          <ScrollView style={s.hojaLista} contentContainerStyle={s.hojaContenido}>
            {children}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

/** Ilustración propia: manzanas de una ciudad vistas desde arriba. */
function VistaAerea() {
  const manzanas = [
    [2, 3, 2],
    [3, 1.4, 2.6],
    [1.8, 2.4, 2.8],
  ];
  const tonos = ['#3B74EE', '#5588F1', '#2F69EA', '#7BA3F5', '#3B74EE', '#4A80F0'];
  return (
    <View
      style={s.aerea}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
      aria-hidden
    >
      <View style={s.aereaMapa}>
        {manzanas.map((fila, i) => (
          <View key={i} style={s.aereaFila}>
            {fila.map((ancho, j) => (
              <View key={j} style={[s.aereaManzana, { flex: ancho }]}>
                {[0, 1, 2, 3].map((k) => (
                  <View
                    key={k}
                    style={[
                      s.aereaLote,
                      {
                        backgroundColor: tonos[(i * 5 + j * 3 + k) % tonos.length],
                        flexGrow: ((i + j + k) % 3) + 1,
                      },
                    ]}
                  />
                ))}
              </View>
            ))}
          </View>
        ))}
      </View>
      <View style={[s.esquina, s.esquinaSI]} />
      <View style={[s.esquina, s.esquinaSD]} />
      <View style={[s.esquina, s.esquinaII]} />
      <View style={[s.esquina, s.esquinaID]} />
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* 7. Pantallas                                                        */
/* ------------------------------------------------------------------ */

function PantallaInicio({ irA, total }) {
  const pasos = [
    'Elige un servicio en Servicios, o responde las preguntas del Asistente.',
    'Completa tus datos en Solicitud y guárdala en este teléfono.',
    'Consulta o elimina lo guardado en Historial.',
  ];
  const textoGuardadas =
    total === 1 ? 'Tienes 1 solicitud guardada' : `Tienes ${total} solicitudes guardadas`;
  return (
    <ScrollView contentContainerStyle={s.contenido}>
      <View style={s.marca}>
        <Text style={s.marcaNombre} accessibilityRole="header">
          AeroVisual
        </Text>
        <Text style={s.marcaCiudad}>Guayaquil, Ecuador</Text>
      </View>
      <VistaAerea />
      <View style={s.bloqueInicio}>
        <Text style={s.eslogan}>Una perspectiva diferente</Text>
        <Text style={s.parrafo}>
          Servicios audiovisuales con drones para inmobiliarias, empresas y particulares.
        </Text>
      </View>
      <Boton titulo="Encontrar mi servicio" icono="compass-outline" onPress={() => irA('asistente')} />
      <Text style={s.notaAcceso}>
        ¿No sabes cuál elegir? El asistente te hace {PREGUNTAS.length} preguntas y te sugiere uno.
      </Text>
      <Boton titulo="Ver los servicios" variante="secundario" onPress={() => irA('catalogo')} />
      <Text style={s.notaAcceso}>¿Ya sabes lo que buscas? Compara los seis y solicita tu cotización.</Text>

      <Text style={[s.subtitulo, s.separado]} accessibilityRole="header">
        Cómo funciona
      </Text>
      {pasos.map((paso, i) => (
        <View key={paso} style={s.paso}>
          <Text style={s.pasoNumero}>{i + 1}</Text>
          <Text style={[s.texto, s.flex]}>{paso}</Text>
        </View>
      ))}

      {total > 0 ? (
        <Pressable
          onPress={() => irA('historial')}
          accessibilityRole="button"
          accessibilityLabel={`${textoGuardadas}. Abrir historial`}
          style={({ pressed }) => [s.accesoHistorial, pressed && s.presionado]}
        >
          <Text style={[s.textoFuerte, s.flex]}>{textoGuardadas}</Text>
          <Ionicons name="chevron-forward" size={20} color={C.azulOscuro} />
        </Pressable>
      ) : null}
      <Text style={[s.ayuda, s.version]}>Versión {VERSION}</Text>
    </ScrollView>
  );
}

function PantallaCatalogo({ solicitar }) {
  const [abierto, setAbierto] = useState(null);
  return (
    <ScrollView contentContainerStyle={s.contenido}>
      <Encabezado titulo="Servicios" texto="Toca un servicio para ver cuándo te conviene y solicitar su cotización." />
      {SERVICIOS.map((servicio) => {
        const activo = abierto === servicio.id;
        return (
          <View key={servicio.id} style={[s.tarjeta, activo && s.tarjetaActiva]}>
            <Pressable
              onPress={() => setAbierto(activo ? null : servicio.id)}
              accessibilityRole="button"
              accessibilityLabel={`${servicio.nombre}. ${servicio.resumen}`}
              aria-expanded={activo}
              style={({ pressed }) => [s.tarjetaCabecera, pressed && s.presionado]}
            >
              <Ionicons name={servicio.icono} size={26} color={C.azul} />
              <View style={s.flex}>
                <Text style={s.textoFuerte}>{servicio.nombre}</Text>
                <Text style={s.textoMenor}>{servicio.resumen}</Text>
              </View>
              <Ionicons
                name={activo ? 'chevron-up' : 'chevron-down'}
                size={20}
                color={C.textoSuave}
              />
            </Pressable>
            {activo ? (
              <View style={s.tarjetaDetalle}>
                <Text style={s.datoEtiqueta}>Para qué sirve</Text>
                <Text style={s.texto}>{servicio.sirve}</Text>
                <Text style={[s.datoEtiqueta, s.datoSeparado]}>Para quién es</Text>
                <Text style={s.texto}>{servicio.para}</Text>
                <Boton
                  titulo="Solicitar cotización"
                  onPress={() => solicitar(servicio.id, 'catalogo')}
                  style={s.botonTarjeta}
                />
              </View>
            ) : null}
          </View>
        );
      })}
    </ScrollView>
  );
}

function PantallaAsistente({ asistente, setAsistente, solicitar }) {
  const { paso, respuestas } = asistente;

  if (paso >= PREGUNTAS.length) {
    const resultado = recomendar(respuestas);
    if (resultado) {
      return (
        <ResultadoAsistente
          resultado={resultado}
          solicitar={solicitar}
          repetir={() => setAsistente({ paso: 0, respuestas: {} })}
          corregir={() => setAsistente({ ...asistente, paso: PREGUNTAS.length - 1 })}
        />
      );
    }
  }

  const indice = Math.min(paso, PREGUNTAS.length - 1);
  const pregunta = PREGUNTAS[indice];
  const esUltima = indice === PREGUNTAS.length - 1;
  const elegida = respuestas[pregunta.id];

  return (
    <ScrollView key={pregunta.id} contentContainerStyle={s.contenido}>
      <Text style={s.textoMenor}>
        Asistente: pregunta {indice + 1} de {PREGUNTAS.length}
      </Text>
      <View style={s.progreso} importantForAccessibility="no" aria-hidden>
        {PREGUNTAS.map((p, i) => (
          <View key={p.id} style={[s.progresoTramo, i <= indice && s.progresoActivo]} />
        ))}
      </View>
      {indice === 0 ? (
        <Text style={[s.parrafo, s.introAsistente]}>
          Al terminar verás qué servicio te conviene y por qué. Puedes volver atrás y cambiar tus
          respuestas.
        </Text>
      ) : null}
      <Text style={[s.titulo, s.tituloPregunta]} accessibilityRole="header">
        {pregunta.titulo}
      </Text>
      <Text style={[s.parrafo, s.ayudaPregunta]}>{pregunta.ayuda}</Text>
      <View accessibilityRole="radiogroup" accessibilityLabel={pregunta.titulo} style={s.grupo}>
        {pregunta.opciones.map((opcion) => (
          <OpcionRadio
            key={opcion.id}
            texto={opcion.texto}
            seleccionada={elegida === opcion.id}
            onPress={() =>
              setAsistente({ paso: indice, respuestas: { ...respuestas, [pregunta.id]: opcion.id } })
            }
          />
        ))}
      </View>
      <View style={s.filaBotones}>
        {indice > 0 ? (
          <Boton
            titulo="Atrás"
            variante="secundario"
            onPress={() => setAsistente({ ...asistente, paso: indice - 1 })}
            style={s.flex}
          />
        ) : null}
        <Boton
          titulo={esUltima ? 'Ver recomendación' : 'Siguiente'}
          deshabilitado={!elegida}
          onPress={() => setAsistente({ ...asistente, paso: indice + 1 })}
          style={s.flexDoble}
        />
      </View>
    </ScrollView>
  );
}

function ResultadoAsistente({ resultado, solicitar, repetir, corregir }) {
  const { principal, alternativa } = resultado;
  const { resumen, comparacion } = explicarResultado(resultado);
  return (
    <ScrollView contentContainerStyle={s.contenido}>
      <Text style={s.textoMenor}>Te recomendamos</Text>
      <View style={s.resultado}>
        <Ionicons name={principal.servicio.icono} size={32} color={C.azul} />
        <Text style={s.titulo} accessibilityRole="header">
          {principal.servicio.nombre}
        </Text>
        <Text style={s.texto}>{principal.servicio.sirve}</Text>

        <Text style={[s.textoFuerte, s.motivosTitulo]}>Por qué te lo sugerimos</Text>
        <Text style={s.texto}>{resumen}</Text>
        <Text style={[s.textoMenor, s.motivosTitulo]}>Puntos que sumó cada respuesta</Text>
        {principal.motivos.map((m) => (
          <View key={m.etiqueta} style={s.motivo}>
            <Text style={[s.texto, s.flex]}>
              {m.etiqueta}: {enMinuscula(m.texto)}
            </Text>
            <Text style={s.motivoPuntos} accessibilityLabel={`suma ${m.puntos} puntos`}>
              +{m.puntos}
            </Text>
          </View>
        ))}
        <View style={[s.motivo, s.motivoTotal]}>
          <Text style={[s.textoFuerte, s.flex]}>Total</Text>
          <Text style={s.textoFuerte}>{principal.puntaje} puntos</Text>
        </View>
        <Boton
          titulo="Usar esta recomendación"
          onPress={() => solicitar(principal.servicio.id, 'asistente')}
          style={s.botonTarjeta}
        />
      </View>

      {alternativa ? (
        <View style={s.tarjeta}>
          <View style={s.tarjetaCabecera}>
            <Ionicons name={alternativa.servicio.icono} size={26} color={C.azul} />
            <View style={s.flex}>
              <Text style={s.textoMenor}>Alternativa, {alternativa.puntaje} puntos</Text>
              <Text style={s.textoFuerte}>{alternativa.servicio.nombre}</Text>
              <Text style={s.textoMenor}>{alternativa.servicio.resumen}</Text>
            </View>
          </View>
          <View style={s.tarjetaDetalle}>
            <Text style={s.textoMenor}>{comparacion}</Text>
            <Boton
              titulo="Elegir la alternativa"
              variante="secundario"
              onPress={() => solicitar(alternativa.servicio.id, 'asistente')}
              style={s.botonTarjeta}
            />
          </View>
        </View>
      ) : (
        <Text style={s.notaReglas}>{comparacion}</Text>
      )}

      <Text style={s.notaReglas}>
        Es una orientación: puedes elegir otro servicio. Sale de reglas fijas que suman puntos según
        tus respuestas. No usa inteligencia artificial generativa.
      </Text>
      <View style={s.filaBotones}>
        <Boton titulo="Cambiar respuestas" variante="texto" onPress={corregir} style={s.flex} />
        <Boton titulo="Empezar de nuevo" variante="texto" onPress={repetir} style={s.flex} />
      </View>
    </ScrollView>
  );
}

function PantallaSolicitud({
  borrador,
  setBorrador,
  errores,
  setErrores,
  confirmada,
  setConfirmada,
  estadoCarga,
  guardarSolicitud,
  irA,
}) {
  const desplazamiento = useRef(null);
  const posiciones = useRef({});
  const ocupado = useRef(false);
  const [eligiendo, setEligiendo] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [falloGuardado, setFalloGuardado] = useState(false);

  const servicio = buscarServicio(borrador.servicioId);
  const ubicar = (campo) => (evento) => {
    posiciones.current[campo] = evento.nativeEvent.layout.y;
  };

  const cambiar = (campo, valor) => {
    setBorrador((previo) => ({ ...previo, [campo]: valor }));
    if (errores[campo]) {
      setErrores((previos) => {
        const resto = { ...previos };
        delete resto[campo];
        return resto;
      });
    }
  };

  const enviar = async () => {
    if (ocupado.current) return; // evita registros dobles
    Keyboard.dismiss();
    const nuevos = validarSolicitud(borrador);
    setErrores(nuevos);
    setFalloGuardado(false);
    const primero = ORDEN_CAMPOS.find((campo) => nuevos[campo]);
    if (primero) {
      const y = posiciones.current[primero] || 0;
      if (desplazamiento.current) {
        desplazamiento.current.scrollTo({ y: Math.max(y - 16, 0), animated: true });
      }
      return;
    }
    ocupado.current = true;
    setGuardando(true);
    try {
      await guardarSolicitud(borrador);
    } catch (_) {
      setFalloGuardado(true);
    } finally {
      ocupado.current = false;
      setGuardando(false);
    }
  };

  if (confirmada) {
    const elegido = buscarServicio(confirmada.servicioId);
    return (
      <ScrollView contentContainerStyle={s.contenido}>
        <View style={s.confirmacion}>
          <Ionicons name="checkmark-circle" size={56} color={C.exito} />
          <Text style={[s.titulo, s.centrado]} accessibilityRole="header">
            Solicitud {confirmada.id} guardada
          </Text>
          <Text style={[s.parrafo, s.centrado]}>{elegido ? elegido.nombre : ''}</Text>
        </View>
        <Aviso texto="Quedó guardada solo en este teléfono y puedes verla en Historial. AeroVisual no la ha recibido, así que no esperes una respuesta por esta solicitud." />
        <Boton
          titulo="Ver historial"
          onPress={() => {
            setConfirmada(null);
            irA('historial');
          }}
        />
        <Boton
          titulo="Crear otra solicitud"
          variante="secundario"
          onPress={() => setConfirmada(null)}
        />
      </ScrollView>
    );
  }

  const cantidadErrores = Object.keys(errores).length;

  return (
    <ScrollView
      ref={desplazamiento}
      contentContainerStyle={s.contenido}
      keyboardShouldPersistTaps="handled"
      // En web, el desplazamiento automático al enfocar un campo lo desenfocaría.
      keyboardDismissMode={Platform.OS === 'web' ? 'none' : 'on-drag'}
    >
      <Encabezado
        titulo="Solicitud de cotización"
        texto="Los campos con * son obligatorios. El teléfono y la fecha son opcionales."
      />
      <Aviso texto="Al guardar, la solicitud queda solo en este teléfono y la encuentras en Historial. La app no la envía a AeroVisual." />

      <View style={s.campo} onLayout={ubicar('servicioId')}>
        <Text style={s.etiqueta}>
          Servicio
          <MarcaObligatorio />
        </Text>
        <Pressable
          onPress={() => {
            Keyboard.dismiss();
            setEligiendo(true);
          }}
          accessibilityRole="button"
          accessibilityLabel={`Servicio: ${servicio ? servicio.nombre : 'sin elegir'}, obligatorio. Toca para cambiarlo`}
          style={({ pressed }) => [
            s.entrada,
            s.selector,
            errores.servicioId && s.entradaError,
            pressed && s.presionado,
          ]}
        >
          <Text style={[s.texto, s.flex, !servicio && { color: C.textoSuave }]}>
            {servicio ? servicio.nombre : 'Elige un servicio'}
          </Text>
          <Ionicons name="chevron-down" size={20} color={C.textoSuave} />
        </Pressable>
        <MensajeError texto={errores.servicioId} />
      </View>

      <Campo
        etiqueta="Nombre"
        value={borrador.nombre}
        onChangeText={(v) => cambiar('nombre', v)}
        error={errores.nombre}
        onLayout={ubicar('nombre')}
        maxLength={LIMITES.nombre}
        autoCapitalize="words"
        autoComplete="name"
      />
      <Campo
        etiqueta="Correo"
        value={borrador.correo}
        onChangeText={(v) => cambiar('correo', v)}
        error={errores.correo}
        onLayout={ubicar('correo')}
        maxLength={LIMITES.correo}
        placeholder="nombre@dominio.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
      />
      <Campo
        etiqueta="Teléfono"
        opcional
        value={borrador.telefono}
        onChangeText={(v) => cambiar('telefono', v)}
        error={errores.telefono}
        onLayout={ubicar('telefono')}
        maxLength={LIMITES.telefono}
        keyboardType="phone-pad"
        autoComplete="tel"
        ayuda="De 7 a 15 dígitos."
      />
      <Campo
        etiqueta="Sector o ubicación"
        value={borrador.sector}
        onChangeText={(v) => cambiar('sector', v)}
        error={errores.sector}
        onLayout={ubicar('sector')}
        maxLength={LIMITES.sector}
        ayuda="Basta con un sector o punto de referencia."
      />
      <Campo
        etiqueta="Fecha tentativa"
        opcional
        value={borrador.fechaTentativa}
        onChangeText={(v) => cambiar('fechaTentativa', formatearFechaEscrita(v))}
        error={errores.fechaTentativa}
        onLayout={ubicar('fechaTentativa')}
        maxLength={10}
        placeholder="DD/MM/AAAA"
        keyboardType="number-pad"
        ayuda="Escribe solo números; las barras se agregan solas."
      />
      <Campo
        etiqueta="Detalle"
        value={borrador.detalle}
        onChangeText={(v) => cambiar('detalle', v)}
        error={errores.detalle}
        onLayout={ubicar('detalle')}
        maxLength={LIMITES.detalle}
        multiline
        ayuda={`${servicio ? servicio.guia : 'Cuenta qué necesitas y para qué lo usarás.'} Mínimo 10 caracteres.`}
        contador={`${borrador.detalle.length}/${LIMITES.detalle}`}
      />

      {cantidadErrores > 0 ? (
        <Aviso
          tipo="error"
          texto={
            cantidadErrores === 1
              ? 'Revisa el campo marcado antes de guardar.'
              : `Revisa los ${cantidadErrores} campos marcados antes de guardar.`
          }
        />
      ) : null}
      {falloGuardado ? (
        <Aviso
          tipo="error"
          texto="No se pudo guardar en el teléfono. Tus datos siguen en el formulario; inténtalo otra vez."
        />
      ) : null}
      {estadoCarga === 'error' ? (
        <Aviso
          tipo="error"
          texto="No se puede guardar porque el historial no se pudo leer. Ábrelo para resolverlo."
        >
          <Boton titulo="Ir al historial" variante="texto" onPress={() => irA('historial')} />
        </Aviso>
      ) : null}

      <Boton
        titulo={guardando ? 'Guardando…' : 'Guardar en este teléfono'}
        deshabilitado={guardando || estadoCarga !== 'listo'}
        onPress={enviar}
      />

      <Hoja visible={eligiendo} titulo="Elige un servicio" onCerrar={() => setEligiendo(false)}>
        <View accessibilityRole="radiogroup" accessibilityLabel="Servicios" style={s.grupo}>
          {SERVICIOS.map((opcion) => (
            <OpcionRadio
              key={opcion.id}
              texto={opcion.nombre}
              seleccionada={opcion.id === borrador.servicioId}
              onPress={() => {
                cambiar('servicioId', opcion.id);
                setEligiendo(false);
              }}
            />
          ))}
        </View>
      </Hoja>
    </ScrollView>
  );
}

function PantallaHistorial({
  solicitudes,
  estadoCarga,
  recargar,
  reiniciarDatos,
  eliminarSolicitud,
  irA,
}) {
  const [abierta, setAbierta] = useState(null); // solicitud en la hoja
  const [vista, setVista] = useState('detalle'); // 'detalle' | 'confirmar'
  const [confirmarReinicio, setConfirmarReinicio] = useState(false);
  const [fallo, setFallo] = useState(false);

  const abrir = (solicitud, modo) => {
    setFallo(false);
    setVista(modo);
    setAbierta(solicitud);
  };

  const eliminar = async () => {
    setFallo(false);
    try {
      await eliminarSolicitud(abierta.id);
      setAbierta(null);
    } catch (_) {
      setFallo(true);
    }
  };

  if (estadoCarga === 'cargando') {
    return (
      <View style={s.centro}>
        <ActivityIndicator size="large" color={C.azul} />
        <Text style={s.parrafo}>Cargando solicitudes…</Text>
      </View>
    );
  }

  if (estadoCarga === 'error') {
    return (
      <ScrollView contentContainerStyle={s.contenido}>
        <Encabezado titulo="Historial de solicitudes" />
        <Aviso
          tipo="error"
          texto="No se pudieron leer las solicitudes guardadas. No se ha borrado nada."
        />
        <Boton titulo="Intentar otra vez" onPress={recargar} />
        {confirmarReinicio ? (
          <>
            <Text style={s.parrafo}>
              Esto borra las solicitudes guardadas en este teléfono y no se puede deshacer.
            </Text>
            <Boton
              titulo="Sí, borrar todo"
              variante="peligro"
              onPress={() => {
                setConfirmarReinicio(false);
                reiniciarDatos();
              }}
            />
            <Boton
              titulo="Cancelar"
              variante="secundario"
              onPress={() => setConfirmarReinicio(false)}
            />
          </>
        ) : (
          <Boton
            titulo="Borrar y empezar de nuevo"
            variante="peligroSuave"
            onPress={() => setConfirmarReinicio(true)}
          />
        )}
      </ScrollView>
    );
  }

  if (solicitudes.length === 0) {
    return (
      <ScrollView contentContainerStyle={[s.contenido, s.contenidoCentrado]}>
        <View style={s.confirmacion}>
          <Ionicons name="document-text-outline" size={48} color={C.azul} />
          <Text style={[s.titulo, s.centrado]} accessibilityRole="header">
            Aún no tienes solicitudes
          </Text>
          <Text style={[s.parrafo, s.centrado]}>
            Cuando guardes una, aparecerá aquí con su número y fecha.
          </Text>
        </View>
        <Boton titulo="Crear la primera" onPress={() => irA('solicitud')} />
      </ScrollView>
    );
  }

  const servicioAbierto = abierta ? buscarServicio(abierta.servicioId) : null;
  const filas = abierta
    ? [
        ['Servicio', servicioAbierto ? servicioAbierto.nombre : 'Servicio no disponible'],
        ['Nombre', abierta.nombre],
        ['Correo', abierta.correo],
        ['Teléfono', abierta.telefono || 'Sin indicar'],
        ['Sector o ubicación', abierta.sector],
        ['Fecha tentativa', abierta.fechaTentativa || 'Sin indicar'],
        ['Detalle', abierta.detalle],
        ['Guardada el', formatearMomento(abierta.creadaEn)],
      ]
    : [];

  return (
    <ScrollView contentContainerStyle={s.contenido}>
      <Encabezado titulo="Historial de solicitudes" />
      <Aviso texto="Están solo en este teléfono y no se han enviado. Si borras la app o sus datos, se pierden." />
      {solicitudes.map((solicitud) => {
        const servicio = buscarServicio(solicitud.servicioId);
        return (
          <View key={solicitud.id} style={[s.tarjeta, s.tarjetaHistorial]}>
            <View style={s.filaTitulo}>
              <Text style={s.folio}>{solicitud.id}</Text>
              <Text style={s.textoMenor}>{formatearMomento(solicitud.creadaEn)}</Text>
            </View>
            <Text style={s.textoFuerte}>
              {servicio ? servicio.nombre : 'Servicio no disponible'}
            </Text>
            <Text style={s.textoMenor} numberOfLines={1}>
              {solicitud.sector}
            </Text>
            <View style={s.filaBotones}>
              <Boton
                titulo="Ver"
                variante="secundario"
                onPress={() => abrir(solicitud, 'detalle')}
                style={s.flex}
              />
              <Boton
                titulo="Eliminar"
                variante="peligroSuave"
                onPress={() => abrir(solicitud, 'confirmar')}
                style={s.flex}
              />
            </View>
          </View>
        );
      })}

      <Hoja
        visible={abierta !== null}
        titulo={
          !abierta
            ? ''
            : vista === 'confirmar'
              ? `¿Eliminar ${abierta.id}?`
              : `Solicitud ${abierta.id}`
        }
        onCerrar={() => setAbierta(null)}
      >
        {vista === 'detalle' ? (
          filas.map(([etiqueta, valor]) => (
            <View key={etiqueta} style={s.dato}>
              <Text style={s.datoEtiqueta}>{etiqueta}</Text>
              <Text style={s.texto} selectable>
                {valor}
              </Text>
            </View>
          ))
        ) : (
          <>
            <Text style={s.parrafo}>Se borrará de este teléfono y no podrás recuperarla.</Text>
            {fallo ? (
              <Aviso tipo="error" texto="No se pudo eliminar. La solicitud sigue guardada." />
            ) : null}
            <Boton titulo="Eliminar solicitud" variante="peligro" onPress={eliminar} />
            <Boton titulo="Conservar" variante="secundario" onPress={() => setAbierta(null)} />
          </>
        )}
      </Hoja>
    </ScrollView>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Navegación y estado central                                      */
/* ------------------------------------------------------------------ */

const PESTANAS = [
  { id: 'inicio', texto: 'Inicio', icono: 'home' },
  { id: 'catalogo', texto: 'Servicios', icono: 'grid' },
  { id: 'asistente', texto: 'Asistente', icono: 'compass' },
  { id: 'solicitud', texto: 'Solicitud', icono: 'create' },
  { id: 'historial', texto: 'Historial', icono: 'time' },
];

function BarraInferior({ actual, irA }) {
  const margenes = useSafeAreaInsets();
  return (
    <View
      style={[s.barra, { paddingBottom: Math.max(margenes.bottom, 6) }]}
      accessibilityRole="tablist"
    >
      {PESTANAS.map((p) => {
        const activa = p.id === actual;
        return (
          <Pressable
            key={p.id}
            onPress={() => irA(p.id)}
            accessibilityRole="tab"
            accessibilityLabel={p.texto}
            aria-selected={activa}
            style={({ pressed }) => [s.pestana, pressed && s.presionado]}
          >
            <Ionicons
              name={activa ? p.icono : `${p.icono}-outline`}
              size={24}
              color={activa ? C.azul : C.textoSuave}
            />
            <Text
              style={[s.pestanaTexto, activa && s.pestanaTextoActivo]}
              numberOfLines={1}
              maxFontSizeMultiplier={1.2}
            >
              {p.texto}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function Aplicacion() {
  const margenes = useSafeAreaInsets();
  const [pestana, setPestana] = useState('inicio');
  const [asistente, setAsistente] = useState({ paso: 0, respuestas: {} });
  const [borrador, setBorrador] = useState(BORRADOR_VACIO);
  const [errores, setErrores] = useState({});
  const [confirmada, setConfirmada] = useState(null);
  const [datos, setDatos] = useState(DATOS_VACIOS);
  const [estadoCarga, setEstadoCarga] = useState('cargando'); // cargando | listo | error
  const [tecladoVisible, setTecladoVisible] = useState(false);

  const recargar = useCallback(async () => {
    setEstadoCarga('cargando');
    try {
      setDatos(await cargarDatos());
      setEstadoCarga('listo');
    } catch (_) {
      setEstadoCarga('error');
    }
  }, []);

  useEffect(() => {
    recargar();
  }, [recargar]);

  useEffect(() => {
    if (Platform.OS === 'web') return undefined;
    const mostrar = Keyboard.addListener('keyboardDidShow', () => setTecladoVisible(true));
    const ocultar = Keyboard.addListener('keyboardDidHide', () => setTecladoVisible(false));
    return () => {
      mostrar.remove();
      ocultar.remove();
    };
  }, []);

  // Botón Atrás de Android: retrocede un nivel antes de salir de la app.
  useEffect(() => {
    if (Platform.OS !== 'android') return undefined;
    const suscripcion = BackHandler.addEventListener('hardwareBackPress', () => {
      if (pestana === 'asistente' && asistente.paso > 0) {
        setAsistente({ ...asistente, paso: asistente.paso - 1 });
        return true;
      }
      if (pestana !== 'inicio') {
        setPestana('inicio');
        return true;
      }
      return false;
    });
    return () => suscripcion.remove();
  }, [pestana, asistente]);

  const irA = (destino) => {
    Keyboard.dismiss();
    // Al salir de la confirmación, el formulario vuelve a estar disponible.
    if (pestana === 'solicitud' && destino !== 'solicitud') setConfirmada(null);
    setPestana(destino);
  };

  const solicitar = (servicioId, origen) => {
    setBorrador((previo) => ({ ...previo, servicioId, origen }));
    setErrores((previos) => {
      const resto = { ...previos };
      delete resto.servicioId;
      return resto;
    });
    setConfirmada(null);
    setPestana('solicitud');
  };

  // Primero se escribe en el teléfono y solo después se actualiza la pantalla.
  const guardarSolicitud = async (contenido) => {
    const resultado = agregarSolicitud(datos, contenido);
    await guardarDatos(resultado.datos);
    setDatos(resultado.datos);
    setBorrador(BORRADOR_VACIO);
    setErrores({});
    setConfirmada(resultado.solicitud);
  };

  const eliminarSolicitud = async (id) => {
    const nuevos = quitarSolicitud(datos, id);
    await guardarDatos(nuevos);
    setDatos(nuevos);
  };

  const reiniciarDatos = async () => {
    try {
      await guardarDatos(DATOS_VACIOS);
      setDatos(DATOS_VACIOS);
      setEstadoCarga('listo');
    } catch (_) {
      setEstadoCarga('error');
    }
  };

  return (
    <KeyboardAvoidingView style={s.raiz} behavior={Platform.OS === 'web' ? undefined : 'padding'}>
      <StatusBar barStyle="dark-content" />
      <View style={[s.marco, { paddingTop: margenes.top }]}>
        <View style={s.flex}>
          {pestana === 'inicio' ? (
            <PantallaInicio irA={irA} total={datos.solicitudes.length} />
          ) : null}
          {pestana === 'catalogo' ? <PantallaCatalogo solicitar={solicitar} /> : null}
          {pestana === 'asistente' ? (
            <PantallaAsistente
              asistente={asistente}
              setAsistente={setAsistente}
              solicitar={solicitar}
            />
          ) : null}
          {pestana === 'solicitud' ? (
            <PantallaSolicitud
              borrador={borrador}
              setBorrador={setBorrador}
              errores={errores}
              setErrores={setErrores}
              confirmada={confirmada}
              setConfirmada={setConfirmada}
              estadoCarga={estadoCarga}
              guardarSolicitud={guardarSolicitud}
              irA={irA}
            />
          ) : null}
          {pestana === 'historial' ? (
            <PantallaHistorial
              solicitudes={datos.solicitudes}
              estadoCarga={estadoCarga}
              recargar={recargar}
              reiniciarDatos={reiniciarDatos}
              eliminarSolicitud={eliminarSolicitud}
              irA={irA}
            />
          ) : null}
        </View>
        {tecladoVisible ? null : <BarraInferior actual={pestana} irA={irA} />}
      </View>
    </KeyboardAvoidingView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Aplicacion />
    </SafeAreaProvider>
  );
}

/* ------------------------------------------------------------------ */
/* Estilos                                                             */
/* ------------------------------------------------------------------ */

const s = StyleSheet.create({
  flex: { flex: 1 },
  flexDoble: { flex: 2 },
  raiz: { flex: 1, backgroundColor: C.fondo },
  marco: { flex: 1, width: '100%', maxWidth: 560, alignSelf: 'center', backgroundColor: C.fondo },
  contenido: { padding: 20, paddingBottom: 36, gap: 12 },
  contenidoCentrado: { flexGrow: 1, justifyContent: 'center' },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  centrado: { textAlign: 'center' },
  separado: { marginTop: 20 },
  notaAcceso: { fontSize: 14, lineHeight: 20, color: C.textoSuave, marginTop: -4, marginBottom: 6 },
  version: { marginTop: 16 },
  grupo: { gap: 10 },
  presionado: { opacity: 0.7 },
  deshabilitado: { opacity: 0.45 },

  titulo: { fontSize: 26, lineHeight: 32, fontWeight: '700', color: C.texto, letterSpacing: -0.4 },
  subtitulo: { fontSize: 19, lineHeight: 25, fontWeight: '700', color: C.texto },
  parrafo: { fontSize: 16, lineHeight: 24, color: C.textoSuave },
  texto: { fontSize: 16, lineHeight: 23, color: C.texto },
  textoFuerte: { fontSize: 16, lineHeight: 22, fontWeight: '600', color: C.texto },
  textoMenor: { fontSize: 14, lineHeight: 20, color: C.textoSuave },
  encabezado: { gap: 4, marginBottom: 4 },

  marca: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap' },
  marcaNombre: { fontSize: 20, fontWeight: '800', color: C.azul, letterSpacing: -0.3 },
  marcaCiudad: { fontSize: 14, color: C.textoSuave },
  bloqueInicio: { gap: 6, marginTop: 8, marginBottom: 8 },
  eslogan: { fontSize: 32, lineHeight: 37, fontWeight: '800', color: C.texto, letterSpacing: -0.9 },

  aerea: { height: 208, borderRadius: 16, overflow: 'hidden', backgroundColor: C.azul },
  aereaMapa: {
    position: 'absolute',
    top: -50,
    bottom: -50,
    left: -40,
    right: -40,
    gap: 12,
    transform: [{ rotate: '-11deg' }],
  },
  aereaFila: { flex: 1, flexDirection: 'row', gap: 12 },
  aereaManzana: { flexDirection: 'row', flexWrap: 'wrap', gap: 3 },
  aereaLote: { width: '40%', height: '46%', borderRadius: 2 },
  esquina: { position: 'absolute', width: 26, height: 26, borderColor: '#FFFFFF' },
  esquinaSI: { top: 20, left: 20, borderTopWidth: 3, borderLeftWidth: 3 },
  esquinaSD: { top: 20, right: 20, borderTopWidth: 3, borderRightWidth: 3 },
  esquinaII: { bottom: 20, left: 20, borderBottomWidth: 3, borderLeftWidth: 3 },
  esquinaID: { bottom: 20, right: 20, borderBottomWidth: 3, borderRightWidth: 3 },

  paso: { flexDirection: 'row', gap: 14, alignItems: 'flex-start' },
  pasoNumero: { fontSize: 16, lineHeight: 23, fontWeight: '800', color: C.azul, minWidth: 14 },
  accesoHistorial: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 52,
    marginTop: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: C.azulSuave,
  },

  boton: {
    minHeight: 50,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  boton_primario: { backgroundColor: C.azul },
  boton_secundario: { backgroundColor: C.fondo, borderColor: C.azulBorde },
  boton_texto: { backgroundColor: 'transparent', paddingHorizontal: 8 },
  boton_peligro: { backgroundColor: C.error },
  boton_peligroSuave: { backgroundColor: C.fondo, borderColor: C.borde },
  botonTexto: { fontSize: 16, fontWeight: '600', textAlign: 'center', flexShrink: 1 },
  botonTarjeta: { marginTop: 14 },
  botonIcono: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', marginRight: -12 },
  filaBotones: { flexDirection: 'row', gap: 10, marginTop: 10 },

  tarjeta: { borderWidth: 1, borderColor: C.borde, borderRadius: 14, backgroundColor: C.fondo },
  tarjetaActiva: { borderColor: C.azul },
  tarjetaCabecera: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 },
  tarjetaDetalle: { paddingHorizontal: 16, paddingBottom: 16 },
  tarjetaHistorial: { padding: 16, gap: 2 },
  filaTitulo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: 4,
  },
  folio: { fontSize: 14, fontWeight: '700', color: C.azulOscuro },
  dato: { gap: 2, paddingBottom: 4 },
  datoEtiqueta: { fontSize: 14, lineHeight: 20, color: C.textoSuave },
  datoSeparado: { marginTop: 10 },

  progreso: { flexDirection: 'row', gap: 6 },
  progresoTramo: { flex: 1, height: 5, borderRadius: 3, backgroundColor: C.borde },
  progresoActivo: { backgroundColor: C.azul },
  introAsistente: { marginTop: 4 },
  tituloPregunta: { marginTop: 12 },
  ayudaPregunta: { marginTop: -6, marginBottom: 6 },
  opcion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 54,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: C.borde,
    borderRadius: 12,
    backgroundColor: C.fondo,
  },
  opcionActiva: { borderColor: C.azul, backgroundColor: C.azulSuave },
  opcionTexto: { flex: 1, fontSize: 16, lineHeight: 22, color: C.texto },
  opcionTextoActivo: { fontWeight: '600' },

  resultado: { backgroundColor: C.azulSuave, borderRadius: 16, padding: 18, gap: 6 },
  motivosTitulo: { marginTop: 10 },
  motivo: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  motivoPuntos: { fontSize: 16, lineHeight: 23, fontWeight: '600', color: C.azulOscuro },
  motivoTotal: { borderTopWidth: 1, borderTopColor: C.azulBorde, paddingTop: 8, marginTop: 4 },
  notaReglas: { fontSize: 14, lineHeight: 20, color: C.textoSuave, marginTop: 4 },

  campo: { gap: 6, marginBottom: 6 },
  etiqueta: { fontSize: 15, fontWeight: '600', color: C.texto },
  opcional: { fontWeight: '400', color: C.textoSuave },
  obligatorio: { color: C.error },
  entrada: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: C.bordeCampo,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: C.texto,
    backgroundColor: C.fondo,
  },
  entradaMultilinea: { minHeight: 120, textAlignVertical: 'top' },
  entradaEnfocada: { borderColor: C.azul },
  entradaError: { borderColor: C.error },
  selector: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  filaError: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  textoError: { flex: 1, fontSize: 14, lineHeight: 20, color: C.error },
  filaAyuda: { flexDirection: 'row', gap: 12 },
  ayuda: { fontSize: 14, lineHeight: 20, color: C.textoSuave },

  aviso: {
    flexDirection: 'row',
    gap: 10,
    padding: 14,
    borderRadius: 12,
    backgroundColor: C.superficie,
  },
  avisoError: { backgroundColor: C.errorFondo },
  avisoTexto: { fontSize: 15, lineHeight: 21, color: C.texto },
  confirmacion: { alignItems: 'center', gap: 8, paddingVertical: 20 },

  velo: { flex: 1, backgroundColor: 'rgba(19, 28, 43, 0.5)', justifyContent: 'flex-end', alignItems: 'center' },
  hoja: {
    flexShrink: 1,
    width: '100%',
    maxWidth: 560,
    backgroundColor: C.fondo,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 12,
  },
  hojaCabecera: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20 },
  hojaLista: { flexGrow: 0, flexShrink: 1 },
  hojaContenido: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 8, gap: 12 },

  barra: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: C.borde,
    backgroundColor: C.fondo,
    paddingTop: 6,
  },
  pestana: { flex: 1, minHeight: 50, alignItems: 'center', justifyContent: 'center', gap: 2 },
  pestanaTexto: { fontSize: 12, color: C.textoSuave },
  pestanaTextoActivo: { color: C.azulOscuro, fontWeight: '700' },
});
