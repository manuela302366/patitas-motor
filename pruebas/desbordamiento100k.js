const ListaEnlazada = require("../src/ListaEnlazada");

const listaGrande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
  listaGrande.agregarAlFinal({ id: i, costo: 1000 });
}

try {
  console.log("Tamaño recursivo:", listaGrande.tamanoRecursivo());
} catch (error) {
  console.error("Error esperado:", error.name, error.message);
}