const catalogo = require("../src/catalogo");
const {
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require("../src/catalogoRecursivo");

// Ajusta estos nombres según tu src/catalogo.js
const SERVICIO_PRIMER_NIVEL = "Consulta general";
const SERVICIO_PROFUNDO = "Gata";
const SERVICIO_INEXISTENTE = "Peluquería";

console.log("=== buscarServicio ===");
console.log("Primer nivel:", buscarServicio(catalogo, SERVICIO_PRIMER_NIVEL));
console.log("Profundo:", buscarServicio(catalogo, SERVICIO_PROFUNDO));
console.log("Inexistente:", buscarServicio(catalogo, SERVICIO_INEXISTENTE));

console.log("\n=== rutaDeServicio ===");
console.log("Primer nivel:", rutaDeServicio(catalogo, SERVICIO_PRIMER_NIVEL));
console.log("Profundo:", rutaDeServicio(catalogo, SERVICIO_PROFUNDO));
console.log("Inexistente:", rutaDeServicio(catalogo, SERVICIO_INEXISTENTE));

console.log("\n=== precioPaquete ===");
const cirugias = catalogo.subcategorias?.find((c) => c.nombre === "Cirugías");
console.log("Catálogo completo:", precioPaquete(catalogo));
console.log("Cirugías (esperado 702000):", cirugias ? precioPaquete(cirugias) : "no encontrada");
console.log("Categoría vacía:", precioPaquete({ nombre: "Vacía", servicios: [], subcategorias: [] }));

console.log("\n=== serviciosEnRango ===");
console.log("80000 - 150000:", serviciosEnRango(catalogo, 80000, 150000));
console.log("Sin coincidencias:", serviciosEnRango(catalogo, 9999999, 99999999));