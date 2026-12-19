const assert = require("assert");

const catalogo = require("../src/dominio/catalogo");
const {
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
} = require("../src/dominio/catalogoRecursivo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/cola");
const Pila = require("../src/estructuras/pila");
const Recepcion = require("../src/dominio/Recepcion");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Editor = require("../src/dominio/Editor");

let fallas = 0;

function probar(nombre, fn) {
  try {
    fn();
    console.log(`OK - ${nombre}`);
  } catch (err) {
    fallas++;
    console.log(`FALLA - ${nombre}: ${err.message}`);
  }
}

// 1. ListaEnlazada (normal y borde)
probar("ListaEnlazada: recursión en historial con elementos", () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal({ servicio: "Consulta", costo: 60000 });
  lista.agregarAlFinal({ servicio: "Vacuna", costo: 45000 });
  assert.strictEqual(lista.tamanoRecursivo(), 2);
  assert.strictEqual(lista.costoTotalRecursivo(), 105000);
});

probar("ListaEnlazada: borde lista vacía", () => {
  const lista = new ListaEnlazada();
  assert.strictEqual(lista.tamanoRecursivo(), 0);
  assert.strictEqual(lista.costoTotalRecursivo(), 0);
});

// 2. Cola (normal y borde)
probar("Cola: FIFO encolar/desencolar", () => {
  const cola = new Cola();
  cola.encolar("A");
  cola.encolar("B");
  assert.strictEqual(cola.desencolar(), "A");
  assert.strictEqual(cola.desencolar(), "B");
});

probar("Cola: borde desencolar vacía", () => {
  const cola = new Cola();
  assert.strictEqual(cola.estaVacia(), true);
  assert.strictEqual(cola.desencolar(), null);
});

// 3. Pila (normal y borde)
probar("Pila: LIFO apilar/desapilar", () => {
  const pila = new Pila();
  pila.apilar(1);
  pila.apilar(2);
  assert.strictEqual(pila.desapilar(), 2);
  assert.strictEqual(pila.desapilar(), 1);
});

probar("Pila: borde desapilar vacía", () => {
  const pila = new Pila();
  assert.strictEqual(pila.estaVacia(), true);
  assert.strictEqual(pila.desapilar(), null);
});

// 4. Recepcion (normal y borde)
probar("Recepcion: urgencia tiene prioridad sobre general", () => {
  const rec = new Recepcion();
  rec.registrarLlegada({ mascota: "Lola", tipo: "General" });
  rec.registrarLlegada({ mascota: "Mía", tipo: "Urgencia" });
  assert.strictEqual(rec.llamarSiguiente().mascota, "Mía");
  assert.strictEqual(rec.llamarSiguiente().mascota, "Lola");
});

probar("Recepcion: borde sin pendientes", () => {
  const rec = new Recepcion();
  assert.strictEqual(rec.hayPendientes(), false);
  assert.strictEqual(rec.llamarSiguiente(), null);
});

// 5. Editor + RegistroClinico (normal y borde)
probar("Editor: agregar, deshacer y rehacer", () => {
  const reg = new RegistroClinico();
  const editor = new Editor(reg);
  editor.agregar("Lola", { servicio: "Consulta", costo: 60000 });
  assert.strictEqual(reg.historiales.get("Lola").tamanio, 1);
  assert.strictEqual(editor.deshacer(), true);
  assert.strictEqual(reg.historiales.get("Lola").tamanio, 0);
  assert.strictEqual(editor.rehacer(), true);
  assert.strictEqual(reg.historiales.get("Lola").tamanio, 1);
});

probar("Editor: borde deshacer/rehacer sin historial", () => {
  const editor = new Editor();
  assert.strictEqual(editor.deshacer(), false);
  assert.strictEqual(editor.rehacer(), false);
});

// 6. Catálogo recursivo (normal y borde)
probar("Catalogo: buscar, ruta y paquete", () => {
  const servicio = buscarServicio(catalogo, "Gata");
  const ruta = rutaDeServicio(catalogo, "Gata");
  assert.strictEqual(servicio.precio, 280000);
  assert.deepStrictEqual(ruta, ["Patitas", "Cirugías", "Esterilización", "Gata"]);
  const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
  assert.strictEqual(precioPaquete(cirugias), 702000);
});

probar("Catalogo: borde servicio inexistente", () => {
  const servicio = buscarServicio(catalogo, "NoExiste");
  assert.ok(servicio === null || servicio === undefined);
});

if (fallas > 0) {
  process.exitCode = 1;
}