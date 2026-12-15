import React from 'react';
import { BackHandler, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import App, { CLAVE } from '../App';

// Datos ficticios en todas las pruebas.
const tocar = async (elemento) => { await fireEvent.press(elemento); };
const pestana = (nombre) => screen.getByRole('tab', { name: nombre });
const boton = (nombre) => screen.getByRole('button', { name: nombre });
const escribir = async (etiqueta, texto) => { await fireEvent.changeText(screen.getByLabelText(etiqueta), texto); };
const abrir = async () => { await render(<App />); await act(async () => {}); };

async function llenar() {
  await tocar(screen.getByLabelText(/^Servicio: /));
  await tocar(screen.getByRole('radio', { name: 'Inspecciones aéreas' }));
  await escribir(/^Nombre/, 'Persona de ejemplo');
  await escribir(/^Correo/, 'ejemplo@example.com');
  await escribir(/^Sector/, 'Sector de ejemplo');
  await escribir(/^Detalle/, 'Texto de ejemplo suficiente.');
}

beforeEach(async () => { await AsyncStorage.clear(); });
afterEach(async () => { await cleanup(); jest.restoreAllMocks(); });

test('navegación: cambiar de pestaña conserva el formulario', async () => {
  await abrir();
  await tocar(pestana('Solicitud'));
  await escribir(/^Nombre/, 'Persona de ejemplo');
  for (const p of ['Inicio', 'Servicios', 'Asistente', 'Historial', 'Solicitud']) await tocar(pestana(p));
  expect(screen.getByLabelText(/^Nombre/).props.value).toBe('Persona de ejemplo');
});

test('formulario vacío: muestra errores, no guarda, y cada error se borra al corregir', async () => {
  await abrir();
  await tocar(pestana('Solicitud'));
  await tocar(boton('Guardar en este teléfono'));
  expect(screen.getByText('Revisa los 5 campos marcados antes de guardar.')).toBeTruthy();
  expect(await AsyncStorage.getItem(CLAVE)).toBeNull();
  await escribir(/^Nombre/, 'Ana');
  expect(screen.queryByText('Escribe tu nombre.')).toBeNull();
});

test('asistente → solicitud → historial → reinicio → eliminar', async () => {
  await abrir();
  await tocar(pestana('Asistente'));
  expect(boton('Siguiente')).toBeDisabled();
  for (const [opcion, sig] of [
    ['Una inmobiliaria', 'Siguiente'], ['Vender o alquilar un inmueble', 'Siguiente'],
    ['Video', 'Siguiente'], ['Una sola vez', 'Ver recomendación'],
  ]) {
    await tocar(screen.getByRole('radio', { name: opcion }));
    await tocar(boton(sig));
  }
  expect(screen.getByText('85 puntos')).toBeTruthy();
  await tocar(boton('Usar esta recomendación'));
  expect(screen.getByText('Video inmobiliario')).toBeTruthy();
  await escribir(/^Nombre/, 'Persona de ejemplo');
  await escribir(/^Correo/, 'ejemplo@example.com');
  await escribir(/^Sector/, 'Sector de ejemplo');
  await escribir(/^Detalle/, 'Texto de ejemplo suficiente.');
  await tocar(boton('Guardar en este teléfono'));
  await waitFor(() => expect(screen.getByText('Solicitud AV-0001 guardada')).toBeTruthy());
  expect(screen.queryByText(/enviada/i)).toBeNull();

  await cleanup(); // equivale a cerrar la app: se pierde la memoria, queda AsyncStorage
  await abrir();
  await tocar(pestana('Historial'));
  expect(screen.getByText('AV-0001')).toBeTruthy();
  await tocar(boton('Eliminar'));
  await tocar(boton('Conservar'));
  expect(screen.getByText('AV-0001')).toBeTruthy();
  await tocar(boton('Eliminar'));
  await tocar(boton('Eliminar solicitud'));
  await waitFor(() => expect(screen.getByText('Aún no tienes solicitudes')).toBeTruthy());
  expect(JSON.parse(await AsyncStorage.getItem(CLAVE)).solicitudes).toHaveLength(0);
});

test('doble toque en Guardar crea un solo registro', async () => {
  await abrir();
  await tocar(pestana('Solicitud'));
  await llenar();
  const b = boton('Guardar en este teléfono');
  await act(async () => { fireEvent.press(b); fireEvent.press(b); });
  await waitFor(() => expect(screen.getByText(/AV-0001 guardada/)).toBeTruthy());
  expect(JSON.parse(await AsyncStorage.getItem(CLAVE)).solicitudes).toHaveLength(1);
});

test('si falla el guardado, avisa y conserva el formulario', async () => {
  await abrir();
  await tocar(pestana('Solicitud'));
  await llenar();
  jest.spyOn(AsyncStorage, 'setItem').mockRejectedValueOnce(new Error('sin espacio'));
  await tocar(boton('Guardar en este teléfono'));
  await waitFor(() => expect(screen.getByText(/No se pudo guardar/)).toBeTruthy());
  expect(screen.getByLabelText(/^Nombre/).props.value).toBe('Persona de ejemplo');
});

test('historial dañado: avisa, bloquea el guardado y no borra nada sin confirmar', async () => {
  await AsyncStorage.setItem(CLAVE, '{mal');
  await abrir();
  await tocar(pestana('Solicitud'));
  expect(boton('Guardar en este teléfono')).toBeDisabled();
  await tocar(pestana('Historial'));
  expect(screen.getByText(/No se pudieron leer/)).toBeTruthy();
  await tocar(boton('Borrar y empezar de nuevo'));
  expect(await AsyncStorage.getItem(CLAVE)).toBe('{mal');
  await tocar(boton('Sí, borrar todo'));
  await waitFor(() => expect(screen.getByText('Aún no tienes solicitudes')).toBeTruthy());
});

test('botón Atrás de Android: retrocede una pregunta, luego al inicio, luego sale', async () => {
  Platform.OS = 'android';
  let atras;
  jest.spyOn(BackHandler, 'addEventListener').mockImplementation((_, f) => { atras = f; return { remove() {} }; });
  await abrir();
  await tocar(pestana('Asistente'));
  await tocar(screen.getByRole('radio', { name: 'Una inmobiliaria' }));
  await tocar(boton('Siguiente'));
  expect(screen.getByText('Asistente: pregunta 2 de 4')).toBeTruthy();
  const r = [];
  await act(async () => { r.push(atras()); });
  expect(screen.getByText('Asistente: pregunta 1 de 4')).toBeTruthy();
  await act(async () => { r.push(atras()); });
  expect(screen.getByText('Una perspectiva diferente')).toBeTruthy();
  await act(async () => { r.push(atras()); });
  expect(r).toEqual([true, true, false]);
  Platform.OS = 'ios';
});

/* ---- Mejoras de claridad de la versión 1.1.0 ---- */

const responder = async (opciones) => {
  await tocar(pestana('Asistente'));
  for (let i = 0; i < opciones.length; i += 1) {
    await tocar(screen.getByRole('radio', { name: opciones[i] }));
    await tocar(boton(i === opciones.length - 1 ? 'Ver recomendación' : 'Siguiente'));
  }
};

test('v1.1 navegación: el inicio explica cada acceso y los accesos abren su pantalla', async () => {
  await abrir();
  expect(screen.getByText(/El asistente te hace 4 preguntas/)).toBeTruthy();
  expect(screen.getByText(/Compara los seis/)).toBeTruthy();
  expect(screen.getByText('Versión 1.1.0')).toBeTruthy();
  await tocar(boton('Encontrar mi servicio'));
  expect(screen.getByText('Asistente: pregunta 1 de 4')).toBeTruthy();
  await tocar(pestana('Inicio'));
  await tocar(boton('Ver los servicios'));
  expect(screen.getByText(/solicitar su cotización/)).toBeTruthy();
});

test('v1.1 asistente: explica el resultado, la alternativa y permite cambiar respuestas', async () => {
  await abrir();
  await responder(['Una inmobiliaria', 'Vender o alquilar un inmueble', 'Video', 'Una sola vez']);
  expect(screen.getByText('Lo que más influyó fue tu objetivo: vender o alquilar un inmueble.')).toBeTruthy();
  expect(screen.getByText(/^Sumó 40 puntos menos/)).toBeTruthy();
  await tocar(boton('Cambiar respuestas'));
  expect(screen.getByRole('radio', { name: 'Una sola vez' })).toBeChecked();
});

test('v1.1 asistente: dice por qué no hay alternativa', async () => {
  await abrir();
  await responder(['Una empresa o negocio', 'Revisar un techo, estructura o terreno', 'No estoy seguro', 'Una sola vez']);
  expect(screen.getByText(/ningún otro servicio llegó a 40 puntos/)).toBeTruthy();
});

test('v1.1 formulario: marca cinco obligatorios y dos opcionales, y avisa del guardado local', async () => {
  await abrir();
  await tocar(pestana('Solicitud'));
  expect(screen.getAllByText(' *')).toHaveLength(5);
  expect(screen.getAllByText(' (opcional)')).toHaveLength(2);
  expect(screen.getByText(/Los campos con \* son obligatorios/)).toBeTruthy();
  expect(screen.getByText(/queda solo en este teléfono/)).toBeTruthy();
});

test('regresión: una solicitud guardada con la versión 1.0.0 se sigue viendo', async () => {
  // Formato de datos que escribía la 1.0.0.
  await AsyncStorage.setItem(CLAVE, JSON.stringify({
    version: 1,
    siguienteNumero: 2,
    solicitudes: [{
      id: 'AV-0001', servicioId: 'video-inmobiliario', nombre: 'Persona de ejemplo',
      correo: 'ejemplo@example.com', telefono: '', sector: 'Sector de ejemplo', fechaTentativa: '',
      detalle: 'Texto de ejemplo suficiente.', origen: 'asistente', creadaEn: '2026-12-15T15:00:00.000Z',
    }],
  }));
  await abrir();
  await tocar(boton('Tienes 1 solicitud guardada. Abrir historial'));
  expect(screen.getByText('AV-0001')).toBeTruthy();
  await tocar(pestana('Solicitud'));
  await llenar();
  await tocar(boton('Guardar en este teléfono'));
  await waitFor(() => expect(screen.getByText('Solicitud AV-0002 guardada')).toBeTruthy());
});
