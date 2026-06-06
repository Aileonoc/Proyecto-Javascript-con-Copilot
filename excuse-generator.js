#!/usr/bin/env node

const who = [
  "Mi perro",
  "Mi vecino",
  "El repartidor",
  "Un alien",
  "Mi impresora",
  "Mi primo",
];

const action = [
  "se comió",
  "rompió",
  "escondió",
  "borró",
  "secuestró",
  "perdió",
];

const what = [
  "mi tarea",
  "mi portátil",
  "las llaves",
  "el informe",
  "la conexión a internet",
  "el archivo del proyecto",
  "la batería del móvil",
];

const when = [
  "hoy",
  "ayer",
  "esta mañana",
  "anoche",
  "hace cinco minutos",
  "justo antes de la reunión",
  "mientras dormía",
];

const [randomWho, randomAction, randomWhat, randomWhen] = [who, action, what, when].map(
  (arr) => arr[Math.floor(Math.random() * arr.length)]
);

const excuse = `${randomWho} ${randomAction} ${randomWhat} ${randomWhen}.`;

console.log(excuse);
