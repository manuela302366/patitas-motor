const ListaEnlazada = require("./ListaEnlazada");

function mostrarEstado(nombrePrueba, lista, resultado = undefined) {
  console.log(`\n--- ${nombrePrueba} ---`);
  if (resultado !== undefined) {
    console.log("Resultado:", resultado);
  }
  console.log("Elementos:", lista.aArreglo());
  console.log("Cabeza:", lista.cabeza ? lista.cabeza.dato : null);
  console.log("Cola:", lista.cola ? lista.cola.dato : null);
  console.log("Cola.siguiente:", lista.cola ? lista.cola.siguiente : null);
  console.log("Tamanio:", lista.obtenerTamanio());
}

const lista = new ListaEnlazada();

// 1. Eliminar en una lista vacía
const elimVacia = lista.eliminar((d) => d === "A");
mostrarEstado("1. Eliminar en lista vacía", lista, elimVacia);
// Esperado: resultado null, cabeza null, cola null, tamanio 0

// 2. Eliminar el único nodo
lista.agregarAlFinal("A");
const elimUnico = lista.eliminar((d) => d === "A");
mostrarEstado("2. Eliminar el único nodo", lista, elimUnico);
// Esperado: resultado "A", cabeza null, cola null, tamanio 0

// Preparamos lista con A -> B -> C para los siguientes casos
lista.agregarAlFinal("A");
lista.agregarAlFinal("B");
lista.agregarAlFinal("C");

// 3. Eliminar la cabeza (con más de un nodo)
const elimCabeza = lista.eliminar((d) => d === "A");
mostrarEstado("3. Eliminar la cabeza", lista, elimCabeza);
// Esperado: resultado "A", cabeza "B", cola "C", cola.siguiente null, tamanio 2

// 4. Eliminar la cola (en este punto la lista tiene B -> C)
const elimCola = lista.eliminar((d) => d === "C");
mostrarEstado("4. Eliminar la cola", lista, elimCola);
// Esperado: resultado "C", cabeza "B", cola "B", cola.siguiente null, tamanio 1

// 5. Eliminar algo que no existe (la lista tiene B)
const elimInexistente = lista.eliminar((d) => d === "Z");
mostrarEstado("5. Eliminar dato inexistente", lista, elimInexistente);
// Esperado: resultado null, cabeza "B", cola "B", tamanio 1

// 6. Insertar después de la cola (la cola actual es "B")
const insertDespuesCola = lista.insertarDespuesDe((d) => d === "B", "D");
mostrarEstado("6. Insertar después de la cola", lista, insertDespuesCola);
// Esperado: resultado true, cabeza "B", cola "D", cola.siguiente null, tamanio 2