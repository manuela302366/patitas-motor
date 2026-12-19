const RegistroClinico = require("./RegistroClinico");

const datosAtenciones = [
  { mascota: "Lola", especie: "gata", fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
  { mascota: "Lola", especie: "gata", fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 },
  { mascota: "Lola", especie: "gata", fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 },

  { mascota: "Toby", especie: "perro", fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 },
  { mascota: "Toby", especie: "perro", fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 },
  { mascota: "Toby", especie: "perro", fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },

  { mascota: "Mía", especie: "gata", fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 },
  { mascota: "Mía", especie: "gata", fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 },
];

const registro = new RegistroClinico();

for (const item of datosAtenciones) {
  registro.registrarAtencion(item.mascota, {
    fecha: item.fecha,
    motivo: item.motivo,
    veterinario: item.veterinario,
    costo: item.costo,
    especie: item.especie,
  });
}

function formatearPesos(valor) {
  return "$" + valor.toLocaleString("es-CO");
}

console.log("=== REPORTE CLÍNICO PATITAS v0.1 ===\n");

for (const mascota of registro.obtenerTodasLasMascotas()) {
  const historial = registro.obtenerHistorial(mascota);
  let costoTotal = 0;

  console.log(`Mascota: ${mascota}`);
  console.log("Historial cronológico:");

  historial.recorrer((atencion) => {
    costoTotal += atencion.costo;
    console.log(`  - [${atencion.fecha}] ${atencion.motivo} | ${atencion.veterinario} | ${formatearPesos(atencion.costo)}`);
  });

  // Buscar vacunación usando el método buscar de ListaEnlazada
  let ultimaVacunacion = null;
  historial.recorrer((atencion) => {
    const coincidencia = historial.buscar(
      (item) => item.fecha === atencion.fecha && item.motivo.toLowerCase().includes("vacun")
    );
    if (coincidencia) {
      ultimaVacunacion = coincidencia;
    }
  });

  const textoVacunacion = ultimaVacunacion
    ? `${ultimaVacunacion.motivo} (${ultimaVacunacion.fecha})`
    : "sin registro";

  console.log(`Número de atenciones: ${historial.obtenerTamanio()}`);
  console.log(`Costo total: ${formatearPesos(costoTotal)}`);
  console.log(`Última vacunación: ${textoVacunacion}`);
  console.log("----------------------------------------\n");
}

