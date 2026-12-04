const ListaEnlazada = require("../src/ListaEnlazada");

function verificarEstado(titulo, lista) {
  console.log(`\n=== ${titulo} ===`);
  console.log("¿Está vacía?:", lista.estaVacia());
  console.log("Tamaño:", lista.obtenerTamanio());
  console.log("Cabeza:", lista.cabeza ? lista.cabeza.dato : null);
  console.log("Cola:", lista.cola ? lista.cola.dato : null);
  console.log("Arreglo:", lista.aArreglo());
}

// --- PRUEBAS AGREGAR AL FINAL (3 casos) ---
const listaFinal = new ListaEnlazada();
verificarEstado("0. Lista inicial vacía", listaFinal);

// Caso 1: Agregar al final en lista vacía
listaFinal.agregarAlFinal("A");
verificarEstado("1. Agregar al final en lista vacía ('A')", listaFinal);

// Caso 2: Agregar al final con 1 nodo
listaFinal.agregarAlFinal("B");
verificarEstado("2. Agregar al final con 1 nodo ('B')", listaFinal);

// Caso 3: Agregar al final con varios nodos
listaFinal.agregarAlFinal("C");
verificarEstado("3. Agregar al final con varios nodos ('C')", listaFinal);

// --- PRUEBAS AGREGAR AL INICIO (3 casos) ---
const listaInicio = new ListaEnlazada();

// Caso 4: Agregar al inicio en lista vacía
listaInicio.agregarAlInicio("X");
verificarEstado("4. Agregar al inicio en lista vacía ('X')", listaInicio);

// Caso 5: Agregar al inicio con 1 nodo
listaInicio.agregarAlInicio("Y");
verificarEstado("5. Agregar al inicio con 1 nodo ('Y')", listaInicio);

// Caso 6: Agregar al inicio con varios nodos
listaInicio.agregarAlInicio("Z");
verificarEstado("6. Agregar al inicio con varios nodos ('Z')", listaInicio);

// --- PRUEBA RECORRER ---
console.log("\n=== Recorriendo listaInicio ===");
listaInicio.recorrer((dato) => {
  console.log("Dato visitado:", dato);
});