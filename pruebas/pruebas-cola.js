const Cola = require("../src/cola");

const colaTurnos = new Cola();

console.log("=== PRUEBA DE COLA DE TURNOS (FIFO) ===\n");
console.log("¿Está vacía al inicio?:", colaTurnos.estaVacia());
console.log("Desencolar en cola vacía:", colaTurnos.desencolar());
console.log("Frente en cola vacía:", colaTurnos.verFrente());
console.log("Tamaño inicial:", colaTurnos.tamanio());

const turnos = [
  { mascota: "Lola", tutor: "Camila Ruiz", horaLlegada: "08:05", motivo: "Vacunación anual" },
  { mascota: "Toby", tutor: "Andrés Mejía", horaLlegada: "08:12", motivo: "Consulta por cojera" },
  { mascota: "Mía", tutor: "Valentina Gil", horaLlegada: "08:18", motivo: "Control posquirúrgico" },
  { mascota: "Max", tutor: "Mateo Restrepo", horaLlegada: "08:25", motivo: "Limpieza dental" },
  { mascota: "Luna", tutor: "Sofía Toro", horaLlegada: "08:30", motivo: "Control de peso" },
];

console.log("\n--- Encolando 5 turnos ---");
for (const turno of turnos) {
  colaTurnos.encolar(turno);
  console.log(
    `Llega ${turno.mascota} (${turno.horaLlegada}) | Frente actual: ${colaTurnos.verFrente().mascota} | En espera: ${colaTurnos.tamanio()}`
  );
}

console.log("\n--- Atendiendo turnos (desencolar) ---");
while (!colaTurnos.estaVacia()) {
  const siguiente = colaTurnos.verFrente();
  console.log(`Siguiente en turno (verFrente): ${siguiente.mascota} - ${siguiente.motivo}`);
  const atendido = colaTurnos.desencolar();
  console.log(`Atendido (desencolar): ${atendido.mascota} | Quedan en espera: ${colaTurnos.tamanio()}`);
}

console.log("\n--- Estado final tras vaciar la cola ---");
console.log("¿Está vacía?:", colaTurnos.estaVacia());
console.log("Frente:", colaTurnos.frente);
console.log("Final:", colaTurnos.final);
console.log("verFrente():", colaTurnos.verFrente());
console.log("Desencolar extra:", colaTurnos.desencolar());
