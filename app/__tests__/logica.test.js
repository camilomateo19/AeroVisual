import {
  BORRADOR_VACIO, CLAVE, DATOS_VACIOS, PREGUNTAS, SERVICIOS,
  agregarSolicitud, cargarDatos, explicarResultado, formatearFechaEscrita, guardarDatos,
  quitarSolicitud, recomendar, validarSolicitud,
} from '../App';

const HOY = new Date(2026, 11, 15, 18, 0);
const valido = {
  ...BORRADOR_VACIO,
  servicioId: 'video-inmobiliario', nombre: 'Persona de ejemplo', correo: 'ejemplo@example.com',
  sector: 'Sector de ejemplo', detalle: 'Texto de ejemplo para la solicitud.',
};
const almacenFalso = (inicial = {}) => {
  const m = { ...inicial };
  return { m, getItem: async (k) => (k in m ? m[k] : null), setItem: async (k, v) => { m[k] = v; } };
};

describe('Recomendador', () => {
  test.each([
    ['inmobiliaria', 'vender', 'video', 'una-vez', 'video-inmobiliario', 85, 'fotografia-aerea', 45],
    ['particular', 'vender', 'fotos', 'una-vez', 'fotografia-aerea', 75, 'video-inmobiliario', 50],
    ['empresa', 'promocionar', 'video', 'una-vez', 'produccion-comercial', 85, 'fotografia-aerea', 40],
    ['particular', 'evento', 'ambos', 'una-vez', 'cobertura-eventos', 60, 'fotografia-aerea', 40],
    ['empresa', 'revisar', 'no-seguro', 'una-vez', 'inspecciones-aereas', 60, null, null],
    ['inmobiliaria', 'avance', 'ambos', 'periodica', 'seguimiento-proyectos', 80, null, null],
  ])('caso de control %s/%s/%s/%s', (perfil, objetivo, formato, frecuencia, id, pts, alt, altPts) => {
    const r = recomendar({ perfil, objetivo, formato, frecuencia });
    expect(r.principal.servicio.id).toBe(id);
    expect(r.principal.puntaje).toBe(pts);
    expect(r.alternativa ? r.alternativa.servicio.id : null).toBe(alt);
    expect(r.alternativa ? r.alternativa.puntaje : null).toBe(altPts);
  });

  test('las 144 combinaciones dan un servicio ligado al objetivo y los seis son alcanzables', () => {
    const [P, O, F, Q] = PREGUNTAS.map((p) => p.opciones);
    const vistos = {};
    let total = 0;
    P.forEach((p) => O.forEach((o) => F.forEach((f) => Q.forEach((q) => {
      const r = recomendar({ perfil: p.id, objetivo: o.id, formato: f.id, frecuencia: q.id });
      const id = r.principal.servicio.id;
      expect(o.puntos[id]).toBeGreaterThan(0);
      vistos[id] = (vistos[id] || 0) + 1;
      total += 1;
    }))));
    expect(total).toBe(144);
    expect(Object.keys(vistos)).toHaveLength(SERVICIOS.length);
  });

  test('empate: gana el servicio principal del objetivo', () => {
    const r = recomendar({ perfil: 'particular', objetivo: 'vender', formato: 'ambos', frecuencia: 'una-vez' });
    expect(r.principal.puntaje).toBe(r.alternativa.puntaje);
    expect(r.principal.servicio.id).toBe('video-inmobiliario');
  });

  test('sin todas las respuestas no hay resultado', () => {
    expect(recomendar({ perfil: 'empresa' })).toBeNull();
  });

  test('todas las reglas apuntan a servicios que existen', () => {
    const ids = SERVICIOS.map((s) => s.id);
    PREGUNTAS.forEach((p) => p.opciones.forEach((o) =>
      Object.keys(o.puntos).forEach((id) => expect(ids).toContain(id))));
  });
});

describe('Explicación del resultado (v1.1.0)', () => {
  test('en las 144 combinaciones coincide con lo que calcularon las reglas', () => {
    const [P, O, F, Q] = PREGUNTAS.map((p) => p.opciones);
    P.forEach((p) => O.forEach((o) => F.forEach((f) => Q.forEach((q) => {
      const r = recomendar({ perfil: p.id, objetivo: o.id, formato: f.id, frecuencia: q.id });
      const { resumen, comparacion } = explicarResultado(r);
      // El motivo citado es de verdad el de mayor puntaje.
      expect(resumen).toContain(r.principal.motivos[0].texto.slice(1));
      expect(r.principal.motivos[0].puntos).toBe(Math.max(...r.principal.motivos.map((m) => m.puntos)));
      if (!r.alternativa) expect(comparacion).toMatch(/ningún otro servicio/);
      else if (r.principal.puntaje === r.alternativa.puntaje) {
        expect(comparacion).toMatch(/^Empató/);
        expect(r.principal.objetivo).toBeGreaterThan(r.alternativa.objetivo);
      } else expect(comparacion).toContain(`Sumó ${r.principal.puntaje - r.alternativa.puntaje} puntos menos`);
    }))));
  });

  test('cada pregunta explica para qué sirve', () => {
    PREGUNTAS.forEach((p) => expect(p.ayuda.length).toBeGreaterThan(10));
  });
});

describe('Validación', () => {
  test('acepta una solicitud válida', () => expect(validarSolicitud(valido, HOY)).toEqual({}));
  test('vacía: marca los cinco campos obligatorios', () => {
    expect(Object.keys(validarSolicitud(BORRADOR_VACIO, HOY)).sort())
      .toEqual(['correo', 'detalle', 'nombre', 'sector', 'servicioId']);
  });
  test('los espacios no cuentan como texto', () => {
    expect(validarSolicitud({ ...valido, nombre: '    ' }, HOY).nombre).toBeTruthy();
  });
  test.each(['ana', 'ana@correo', 'a b@x.com', '@x.com', 'a@x..com', 'a@@x.com'])('rechaza el correo %s', (correo) => {
    expect(validarSolicitud({ ...valido, correo }, HOY).correo).toBeTruthy();
  });
  test.each(['a@x.com', 'ana.perez+1@mail.empresa.com.ec', ' a@x.com '])('acepta el correo "%s"', (correo) => {
    expect(validarSolicitud({ ...valido, correo }, HOY).correo).toBeUndefined();
  });
  test.each(['123456', 'abc1234567', '1234567890123456', '++5939999999'])('rechaza el teléfono %s', (telefono) => {
    expect(validarSolicitud({ ...valido, telefono }, HOY).telefono).toBeTruthy();
  });
  test.each(['', '0999999999', '+593 99 999 9999', '04-123-4567'])('acepta el teléfono "%s"', (telefono) => {
    expect(validarSolicitud({ ...valido, telefono }, HOY).telefono).toBeUndefined();
  });
  test.each(['31/02/2027', '00/01/2027', '10/13/2027', '1/1/2027', '14/12/2026'])('rechaza la fecha %s', (f) => {
    expect(validarSolicitud({ ...valido, fechaTentativa: f }, HOY).fechaTentativa).toBeTruthy();
  });
  test.each(['', '15/12/2026', '29/02/2028'])('acepta la fecha "%s"', (f) => {
    expect(validarSolicitud({ ...valido, fechaTentativa: f }, HOY).fechaTentativa).toBeUndefined();
  });
  test('límites de longitud', () => {
    const e = validarSolicitud({ ...valido, nombre: 'a'.repeat(61), sector: 'a'.repeat(81), detalle: 'a'.repeat(501) }, HOY);
    expect(Object.keys(e).sort()).toEqual(['detalle', 'nombre', 'sector']);
  });
  test('la fecha se formatea al escribir y al borrar', () => {
    expect(['2', '25', '251', '25/12/2', '25122026', '25/', 'ab'].map(formatearFechaEscrita))
      .toEqual(['2', '25', '25/1', '25/12/2', '25/12/2026', '25', '']);
  });
});

describe('Almacenamiento', () => {
  test('guardar, releer y eliminar', async () => {
    const a = almacenFalso();
    let datos = await cargarDatos(a);
    expect(datos).toEqual(DATOS_VACIOS);
    datos = agregarSolicitud(datos, valido, HOY).datos;
    datos = agregarSolicitud(datos, valido, HOY).datos;
    await guardarDatos(datos, a);
    const releidos = await cargarDatos(a);
    expect(releidos.solicitudes.map((s) => s.id)).toEqual(['AV-0002', 'AV-0001']);
    await guardarDatos(quitarSolicitud(releidos, 'AV-0002'), a);
    const final = await cargarDatos(a);
    expect(final.solicitudes.map((s) => s.id)).toEqual(['AV-0001']);
    expect(agregarSolicitud(final, valido, HOY).solicitud.id).toBe('AV-0003'); // no reutiliza números
    expect(DATOS_VACIOS.solicitudes).toHaveLength(0);
  });
  test.each(['{mal', '{"version":2}', 'null', '{"version":1,"siguienteNumero":1,"solicitudes":[null]}'])(
    'datos dañados (%s): avisa y no los borra', async (texto) => {
      const a = almacenFalso({ [CLAVE]: texto });
      await expect(cargarDatos(a)).rejects.toThrow();
      expect(a.m[CLAVE]).toBe(texto);
    });
});
