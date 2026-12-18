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

function buscarServicio(categoria, nombre) {
  if (!categoria || typeof categoria !== "object") {
    return null;
  }

  const servicios = Array.isArray(categoria.servicios) ? categoria.servicios : [];
  for (const servicio of servicios) {
    if (servicio && servicio.nombre === nombre) {
      return servicio;
    }
  }

  const subcategorias = Array.isArray(categoria.subcategorias)
    ? categoria.subcategorias
    : [];

  for (const subcategoria of subcategorias) {
    const encontrado = buscarServicio(subcategoria, nombre);
    if (encontrado !== null) {
      return encontrado;
    }
  }

  return null;
}

function rutaDeServicio(categoria, nombre) {
  if (!categoria || typeof categoria !== "object") {
    return null;
  }

  const servicios = Array.isArray(categoria.servicios) ? categoria.servicios : [];
  for (const servicio of servicios) {
    if (servicio && servicio.nombre === nombre) {
      return [categoria.nombre, servicio.nombre];
    }
  }

  const subcategorias = Array.isArray(categoria.subcategorias)
    ? categoria.subcategorias
    : [];

  for (const subcategoria of subcategorias) {
    const rutaSub = rutaDeServicio(subcategoria, nombre);
    if (rutaSub !== null) {
      return [categoria.nombre, ...rutaSub];
    }
  }

  return null;
}
 function sumarPreciosRecursivo(categoria) {
  if (!categoria || typeof categoria !== "object") {
    return 0;
  }

  let total = 0;

  const servicios = Array.isArray(categoria.servicios) ? categoria.servicios : [];
  for (const servicio of servicios) {
    if (servicio && typeof servicio.precio === "number") {
      total += servicio.precio;
    }
  }

  const subcategorias = Array.isArray(categoria.subcategorias)
    ? categoria.subcategorias
    : [];
  for (const subcategoria of subcategorias) {
    total += sumarPreciosRecursivo(subcategoria);
  }

  return total;
}

function precioPaquete(categoria) {
  const subtotal = sumarPreciosRecursivo(categoria);
  return subtotal * 0.9;
}

function serviciosEnRango(categoria, min, max) {
  if (!categoria || typeof categoria !== "object") {
    return [];
  }

  const resultados = [];

  const servicios = Array.isArray(categoria.servicios) ? categoria.servicios : [];
  for (const servicio of servicios) {
    if (
      servicio &&
      typeof servicio.precio === "number" &&
      servicio.precio >= min &&
      servicio.precio <= max
    ) {
      resultados.push(servicio);
    }
  }

  const subcategorias = Array.isArray(categoria.subcategorias)
    ? categoria.subcategorias
    : [];
  for (const subcategoria of subcategorias) {
    resultados.push(...serviciosEnRango(subcategoria, min, max));
  }

  return resultados;
}



console.log("Total servicios:", contarServicios(catalogo));
console.log("Profundidad:", profundidad(catalogo));
listarCatalogo(catalogo);

module.exports = {
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
};