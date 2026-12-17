const { performance } = require("perf_hooks");
const Cola = require("../src/cola");

const N = 100_000;

// 1. Cola basada en nodos
const cola = new Cola();
const t0Cola = performance.now();
for (let i = 0; i < N; i++) {
  cola.encolar({ mascota: `Turno-${i}`, tutor: "Tutor", horaLlegada: "08:00", motivo: "Control" });
}
for (let i = 0; i < N; i++) {
  cola.desencolar();
}
const t1Cola = performance.now();

// 2. Arreglo con push y shift
const arreglo = [];
const t0Arr = performance.now();
for (let i = 0; i < N; i++) {
  arreglo.push({ mascota: `Turno-${i}`, tutor: "Tutor", horaLlegada: "08:00", motivo: "Control" });
}
for (let i = 0; i < N; i++) {
  arreglo.shift();
}
const t1Arr = performance.now();

console.log(`Cola (encolar + desencolar ${N}): ${(t1Cola - t0Cola).toFixed(2)} ms`);
console.log(`Arreglo push + shift (${N}): ${(t1Arr - t0Arr).toFixed(2)} ms`);
