const cat = require("../src/catalogo");
const { contarServicios, listarCatalogo, profundidad } = require("../src/catalogoRecursivo");

console.log("Total:", contarServicios(cat));
console.log("Profundidad:", profundidad(cat));
listarCatalogo(cat);