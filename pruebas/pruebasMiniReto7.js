const Editor = require("../src/Editor");

const editor = new Editor();
const mascota = "Luna";

const mostrarEstado = (paso) => {
  const hist = editor.registro.obtenerHistorial(mascota);
  const items = hist ? hist.aArreglo() : [];
  console.log(
    `${paso} -> Historial: [${items.join(", ")}] | deshacer: ${editor.pilaDeshacer.tamanio()} | rehacer: ${editor.pilaRehacer.tamanio()}`
  );
};

editor.agregar(mascota, "A");
mostrarEstado("1. agregar A");

editor.agregar(mascota, "B");
mostrarEstado("2. agregar B");

editor.eliminar(mascota, (x) => x === "A");
mostrarEstado("3. eliminar A");

editor.deshacer();
mostrarEstado("4. deshacer");

editor.deshacer();
mostrarEstado("5. deshacer");

editor.rehacer();
mostrarEstado("6. rehacer");

editor.agregar(mascota, "C");
mostrarEstado("7. agregar C");

editor.rehacer();
mostrarEstado("8. rehacer (no debe hacer nada)");
