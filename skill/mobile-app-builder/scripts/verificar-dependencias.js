#!/usr/bin/env node
/**
 * Comprueba, antes de abrir Expo Snack, que cada paquete importado en App.js
 * esté en package.json y que el SDK del proyecto coincida con el de Expo Go.
 *
 * Uso:  node verificar-dependencias.js App.js package.json --sdk 58
 *
 * No instala nada, no usa internet y no comprueba que las versiones sean
 * compatibles entre sí. No sustituye abrir la app en el teléfono.
 */
const fs = require('fs');

const args = process.argv.slice(2);
const iSdk = args.indexOf('--sdk');
const sdk = iSdk >= 0 ? ((args[iSdk + 1] || '').match(/^\d+/) || [])[0] : undefined;
const [rutaApp, rutaPaquete] = args.filter((_, i) => iSdk < 0 || (i !== iSdk && i !== iSdk + 1));

if (!rutaApp || !rutaPaquete || !sdk) {
  console.error('Uso: node verificar-dependencias.js App.js package.json --sdk <número que muestra Expo Go>');
  process.exit(2);
}

const codigo = fs.readFileSync(rutaApp, 'utf8');
const declaradas = JSON.parse(fs.readFileSync(rutaPaquete, 'utf8')).dependencies || {};

// Paquetes que Snack ya incluye con el SDK.
const INCLUIDOS = new Set(['react', 'react-native', 'expo']);

const patrones = [
  /^\s*(?:import|export)\s[^'"`;]*?\bfrom\s*['"]([^'"]+)['"]/gm,
  /^\s*import\s*['"]([^'"]+)['"]/gm,
  /^(?!\s*(?:\/\/|\*)).*?\b(?:require|import)\(\s*['"]([^'"]+)['"]\s*\)/gm,
];
const usados = new Set();
for (const patron of patrones) {
  for (const [, ruta] of codigo.matchAll(patron)) {
    if (ruta.startsWith('.') || ruta.startsWith('/')) continue;
    const partes = ruta.split('/');
    usados.add(ruta.startsWith('@') ? partes.slice(0, 2).join('/') : partes[0]);
  }
}

const externas = [...usados].filter((n) => !INCLUIDOS.has(n)).sort();
const faltan = externas.filter((n) => !declaradas[n]);
const sdkProyecto = ((declaradas.expo || '').match(/\d+/) || [])[0];
const errores = [];

console.log('Dependencias que usa App.js:');
if (!externas.length) console.log('  ninguna externa');
externas.forEach((n) => console.log(`  ${declaradas[n] ? 'OK   ' : 'FALTA'} ${n} ${declaradas[n] || ''}`));

if (faltan.length) errores.push(`Agrega a package.json: ${faltan.join(', ')}`);
if (!sdkProyecto) errores.push('package.json no declara la versión de expo.');
else if (sdkProyecto !== sdk) {
  errores.push(`El proyecto usa SDK ${sdkProyecto} y Expo Go muestra SDK ${sdk}. Deben coincidir.`);
}

if (errores.length) {
  console.log('\nNO ENTREGAR TODAVÍA:');
  errores.forEach((e) => console.log(`  - ${e}`));
  process.exit(1);
}

const lista = externas.map((n) => `${n}@${declaradas[n]}`).join(',');
console.log(`\nSDK ${sdk}: coincide con el de Expo Go indicado.`);
console.log('Enlace para abrir Snack con el SDK y las dependencias ya cargadas:');
console.log(
  `https://snack.expo.dev/?platform=web&sdkVersion=${sdk}.0.0` +
    (lista ? `&dependencies=${encodeURIComponent(lista)}` : '')
);
