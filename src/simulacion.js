const Recepcion = require("./Recepcion");

function horaAMinutos(horaStr) {
  const [horas, minutos] = horaStr.split(":").map(Number);
  return horas * 60 + minutos;
}

function minutosAHora(totalMinutos) {
  const horas = Math.floor(totalMinutos / 60);
  const minutos = totalMinutos % 60;
  return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}`;
}

const llegadasSabado = [
  { hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
  { hora: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
  { hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
  { hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
  { hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
  { hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
  { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" },
];

const DURACION_ATENCION = 20;

function simularManana(turnos) {
  const recepcion = new Recepcion();
  const eventos = turnos
    .map((t) => ({
      ...t,
      llegadaMin: horaAMinutos(t.hora),
    }))
    .sort((a, b) => a.llegadaMin - b.llegadaMin);

  let indiceLlegada = 0;
  let tiempoActual = eventos.length > 0 ? eventos[0].llegadaMin : 0;
  let consultorioLibreDesde = tiempoActual;
  let enAtencionHasta = null;
  let turnoActual = null;

  const atendidos = [];
  let esperaUrgenciasTotal = 0;
  let cantidadUrgencias = 0;
  let esperaGeneralesTotal = 0;
  let cantidadGenerales = 0;

  while (indiceLlegada < eventos.length || recepcion.hayPendientes() || turnoActual !== null) {
    // 1. Si hay alguien en atención y ya terminó a esta hora, liberar consultorio
    if (turnoActual !== null && tiempoActual >= enAtencionHasta) {
      turnoActual = null;
      enAtencionHasta = null;
      consultorioLibreDesde = tiempoActual;
    }

    // 2. Registrar todas las llegadas que ocurren en este minuto o antes
    while (indiceLlegada < eventos.length && eventos[indiceLlegada].llegadaMin <= tiempoActual) {
      recepcion.registrarLlegada(eventos[indiceLlegada]);
      indiceLlegada++;
    }

    // 3. Si el consultorio está libre y hay pacientes esperando, llamar al siguiente
    if (turnoActual === null && tiempoActual >= consultorioLibreDesde && recepcion.hayPendientes()) {
      const siguiente = recepcion.llamarSiguiente();
      const inicioMin = tiempoActual;
      const esperaMin = inicioMin - siguiente.llegadaMin;

      turnoActual = siguiente;
      enAtencionHasta = inicioMin + DURACION_ATENCION;

      atendidos.push({
        mascota: siguiente.mascota,
        tipo: siguiente.tipo,
        llegada: siguiente.hora,
        atencion: minutosAHora(inicioMin),
        esperaMin,
      });

      if (siguiente.tipo === "Urgencia") {
        esperaUrgenciasTotal += esperaMin;
        cantidadUrgencias++;
      } else {
        esperaGeneralesTotal += esperaMin;
        cantidadGenerales++;
      }
    }

    // 4. Avanzar al siguiente instante relevante (fin de atención o próxima llegada)
    const siguienteLlegadaMin =
      indiceLlegada < eventos.length ? eventos[indiceLlegada].llegadaMin : Infinity;
    const siguienteFinMin = enAtencionHasta !== null ? enAtencionHasta : Infinity;
    const proximoTiempo = Math.min(siguienteLlegadaMin, siguienteFinMin);

    if (proximoTiempo === Infinity) {
      break;
    }
    tiempoActual = proximoTiempo;
  }

  const promedioUrgencias =
    cantidadUrgencias > 0 ? (esperaUrgenciasTotal / cantidadUrgencias).toFixed(2) : "0.00";
  const promedioGenerales =
    cantidadGenerales > 0 ? (esperaGeneralesTotal / cantidadGenerales).toFixed(2) : "0.00";

  console.log("=== SIMULACIÓN DE RECEPCIÓN (SÁBADO POR LA MAÑANA) ===\n");
  for (const item of atendidos) {
    console.log(
      `${item.mascota} (${item.tipo}) | Llegada: ${item.llegada} | Atención: ${item.atencion} | Espera: ${item.esperaMin} min`
    );
  }

  console.log("\n=== PROMEDIOS DE ESPERA ===");
  console.log(`Promedio Urgencias: ${promedioUrgencias} min`);
  console.log(`Promedio Generales: ${promedioGenerales} min`);
}

simularManana(llegadasSabado);
