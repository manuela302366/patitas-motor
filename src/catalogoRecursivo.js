const catalogo = require("./catalogo");

function contarServicios(categoria) {
  let total = categoria.servicios.length;
  for (const sub of categoria.subcategorias) {
    total += contarServicios(sub);
  }
  return total;
}

function listarCatalogo(categoria, nivel = 0) {
  const sangria = "  ".repeat(nivel);
  console.log(`${sangria}- ${categoria.nombre}`);

  for (const servicio of categoria.servicios) {
    console.log(`${sangria}  * ${servicio.nombre} ($${servicio.precio.toLocaleString("es-CO")})`);
  }

  for (const sub of categoria.subcategorias) {
    listarCatalogo(sub, nivel + 1);
  }
}

function profundidad(categoria) {
  if (!categoria.subcategorias || categoria.subcategorias.length === 0) {
    return 1;
  }

  let maxSub = 0;
  for (const sub of categoria.subcategorias) {
    const profSub = profundidad(sub);
    if (profSub > maxSub) {
      maxSub = profSub;
    }
  }
  return 1 + maxSub;
}

console.log("Total servicios:", contarServicios(catalogo));
console.log("Profundidad:", profundidad(catalogo));
listarCatalogo(catalogo);


module.exports = {
  contarServicios,
  listarCatalogo,
  profundidad,
};