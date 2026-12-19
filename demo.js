const catalogo = require("./src/dominio/catalogo");
const {
  listarCatalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
} = require("./src/dominio/catalogoRecursivo");
const ListaEnlazada = require("./src/estructuras/ListaEnlazada");
const Recepcion = require("./src/dominio/Recepcion");
const Editor = require("./src/dominio/Editor");

function seccion(titulo, fn) {
  console.log(`\n==================== ${titulo} ====================`);
  fn();
}

seccion("1. Catálogo de servicios y jerarquía", () => {
  if (typeof listarCatalogo === "function") {
    listarCatalogo(catalogo);
  } else {
    console.log(JSON.stringify(catalogo, null, 2));
  }
});

seccion("2. Simulación de la mañana con urgencias", () => {
  const recepcion = new Recepcion();
  recepcion.registrarLlegada({ mascota: "Lola", servicio: "Consulta general", tipo: "General" });
  recepcion.registrarLlegada({ mascota: "Toby", servicio: "Dermatología", tipo: "General" });
  recepcion.registrarLlegada({ mascota: "Mía", servicio: "Urgencia clínica", tipo: "Urgencia" });

  console.log("Turno 1:", recepcion.llamarSiguiente());
  console.log("Turno 2:", recepcion.llamarSiguiente());
  console.log("Turno 3:", recepcion.llamarSiguiente());
  console.log("¿Quedan pendientes?:", recepcion.hayPendientes());
});

seccion("3. Corrección con deshacer y rehacer", () => {
  const editor = new Editor();
  editor.agregar("Lola", { servicio: "Consulta general", costo: 60000 });
  editor.agregar("Lola", { servicio: "Rabia", costo: 45000 });
  console.log("Registro tras agregar:", editor.registro);

  console.log("Deshacer:", editor.deshacer());
  console.log("Registro tras deshacer:", editor.registro);

  console.log("Rehacer:", editor.rehacer());
  console.log("Registro tras rehacer:", editor.registro);
});

seccion("4. Historiales finales", () => {
  const lola = new ListaEnlazada();
  lola.agregarAlFinal({ servicio: "Consulta general", costo: 60000 });
  lola.agregarAlFinal({ servicio: "Rabia", costo: 45000 });

  console.log("Tamaño:", lola.tamanoRecursivo(), "| Costo total:", lola.costoTotalRecursivo());
  console.log("Historial inverso:");
  lola.imprimirAlReves();
});

seccion("5. Búsqueda de servicio, ruta y precio de paquete", () => {
  const nombre = "Gata";
  console.log("Servicio:", buscarServicio(catalogo, nombre));
  console.log("Ruta:", rutaDeServicio(catalogo, nombre));

  const subcategorias = Array.isArray(catalogo) ? catalogo : catalogo.subcategorias || [];
  const cirugias = subcategorias.find((c) => c.nombre === "Cirugías");
  console.log("Precio paquete Cirugías:", cirugias ? precioPaquete(cirugias) : null);
});