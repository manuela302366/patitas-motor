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

// --- PRUEBA BUSCAR ---
console.log("\n=== Prueba buscar ===");
const encontrado = listaFinal.buscar((item) => item === "B");
console.log("Buscar 'B' (debe dar 'B'):", encontrado);

const noExiste = listaFinal.buscar((item) => item === "Z");
console.log("Buscar 'Z' (debe dar null):", noExiste);

// --- PRUEBA INSERTAR DESPUÉS DE ---
console.log("\n=== Prueba insertarDespuesDe ===");
const insMedio = listaFinal.insertarDespuesDe((item) => item === "B", "B2");
console.log("Insertar 'B2' después de 'B' (true):", insMedio);
console.log("Arreglo:", listaFinal.aArreglo());
console.log("Cabeza:", listaFinal.cabeza.dato, "| Cola:", listaFinal.cola.dato, "| Tamaño:", listaFinal.obtenerTamanio());

const insCola = listaFinal.insertarDespuesDe((item) => item === "C", "D");
console.log("\nInsertar 'D' después de la cola 'C' (true):", insCola);
console.log("Arreglo:", listaFinal.aArreglo());
console.log("Cabeza:", listaFinal.cabeza.dato, "| Cola:", listaFinal.cola.dato, "| Tamaño:", listaFinal.obtenerTamanio());

const insNoExiste = listaFinal.insertarDespuesDe((item) => item === "Z", "W");
console.log("\nInsertar después de 'Z' inexistente (false):", insNoExiste);
console.log("Arreglo sin cambios:", listaFinal.aArreglo());