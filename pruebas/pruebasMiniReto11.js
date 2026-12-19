const ListaEnlazada = require("../src/ListaEnlazada");

function construirHistorial(atenciones) {
  const lista = new ListaEnlazada();
  for (const atencion of atenciones) {
    lista.agregarAlFinal(atencion);
  }
  return lista;
}

const historiales = {
  Lola: [
    { servicio: "Consulta general", costo: 60000 },
    { servicio: "Rabia", costo: 45000 },
  ],
  Toby: [
    { servicio: "Dermatología", costo: 110000 },
    { servicio: "Profilaxis con anestesia", costo: 150000 },
    { servicio: "Triple felina", costo: 85000 },
  ],
  Mia: [],
};

for (const [nombre, atenciones] of Object.entries(historiales)) {
  const lista = construirHistorial(atenciones);
  let costoIterativo = 0;
  lista.recorrer((item) => {
    costoIterativo += item.costo ?? item.precio ?? 0;
  });

  const cond = (item) => item.costo >= 100000;
  const tamOk = lista.obtenerTamanio() === lista.tamanoRecursivo();
  const costoOk = costoIterativo === lista.costoTotalRecursivo();
  const buscarOk =
    JSON.stringify(lista.buscar(cond)) === JSON.stringify(lista.buscarRecursivo(cond));

  console.log(`${nombre} -> tamaño: ${tamOk}, costo: ${costoOk}, buscar: ${buscarOk}`);
  console.log(`--- imprimirAlReves (${nombre}) ---`);
  lista.imprimirAlReves();
}