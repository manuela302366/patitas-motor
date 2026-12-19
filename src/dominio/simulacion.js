const Recepcion = require("./Recepcion");
const RegistroClinico = require("./RegistroClinico");
const Editor = require("./Editor");

function horaAMinutos(horaStr) {
  const [horas, minutos] = horaStr.split(":").map(Number);
  return horas * 60 + minutos;
}

function minutosAHora(totalMinutos) {
  const horas = Math.floor(totalMinutos / 60);
  const minutos = totalMinutos % 60;
  return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}`;
}

function formatearPesos(valor) {
  return "$" + (valor || 0).toLocaleString("es-CO");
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
  const registro = new RegistroClinico();
  const editor = new Editor(registro);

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
    // 1. Si hay alguien en atención y ya terminó, registrar en historial vía Editor y liberar
    if (turnoActual !== null && tiempoActual >= enAtencionHasta) {
      const atencion = {
        fecha: "Sábado",
        hora: minutosAHora(enAtencionHasta),
        tipo: turnoActual.tipo,
        motivo: turnoActual.motivo,
        veterinario: turnoActual.tipo === "Urgencia" ? "Dra. Ríos" : "Dr. Gómez",
        costo: turnoActual.tipo === "Urgencia" ? 120000 : 60000,
      };

      editor.agregar(turnoActual.mascota, atencion);

      turnoActual = null;
      enAtencionHasta = null;
      consultorioLibreDesde = tiempoActual;
    }

    // 2. Registrar llegadas hasta el minuto actual
    while (indiceLlegada < eventos.length && eventos[indiceLlegada].llegadaMin <= tiempoActual) {
      recepcion.registrarLlegada(eventos[indiceLlegada]);
      indiceLlegada++;
    }

    // 3. Llamar al siguiente si el consultorio está libre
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

    // 4. Avanzar al siguiente evento
    const siguienteLlegadaMin =
      indiceLlegada < eventos.length ? eventos[indiceLlegada].llegadaMin : Infinity;
    const siguienteFinMin = enAtencionHasta !== null ? enAtencionHasta : Infinity;
    const proximoTiempo = Math.min(siguienteLlegadaMin, siguienteFinMin);

    if (proximoTiempo === Infinity) {
      break;
    }
    tiempoActual = proximoTiempo;
  }

  // Instrucción 4: Validación con sala vacía
  const siguienteSinSala = recepcion.llamarSiguiente();
  if (!siguienteSinSala) {
    console.log("[Aviso] Sala de espera vacía: no hay mascotas pendientes por llamar.\n");
  }

  // Instrucción 2: Simular error de recepcionista y corregir con deshacer()
  const atencionError = {
    fecha: "Sábado",
    hora: "10:30",
    tipo: "General",
    motivo: "Registro erróneo de control",
    veterinario: "Dr. Gómez",
    costo: 0,
  };
  editor.agregar("Max", atencionError);
  console.log("[Corrección] Se detectó un registro erróneo en Max; aplicando deshacer()...");
  const deshizo = editor.deshacer();

  if (deshizo) {
    // Re-asegurar registro correcto en Luna si tu eliminarAtencion no usa predicado por objeto
    editor.agregar("Luna", {
      fecha: "Sábado",
      hora: "10:35",
      tipo: "Urgencia",
      motivo: "Control post-intoxicación",
      veterinario: "Dra. Ríos",
      costo: 50000,
    });
  }

  // Instrucción 3: Reporte de atención y promedios
  const promedioUrgencias =
    cantidadUrgencias > 0 ? (esperaUrgenciasTotal / cantidadUrgencias).toFixed(2) : "0.00";
  const promedioGenerales =
    cantidadGenerales > 0 ? (esperaGeneralesTotal / cantidadGenerales).toFixed(2) : "0.00";

  console.log("=== SIMULACIÓN DE RECEPCIÓN (SÁBADO POR LA MAÑANA) ===\n");
  atendidos.forEach((item, idx) => {
    console.log(
      `${idx + 1}. ${item.mascota} (${item.tipo}) | Llegada: ${item.llegada} | Atención: ${item.atencion} | Espera: ${item.esperaMin} min`
    );
  });

  console.log("\n=== PROMEDIOS DE ESPERA ===");
  console.log(`Promedio Urgencias: ${promedioUrgencias} min`);
  console.log(`Promedio Generales: ${promedioGenerales} min`);

  // Historial actualizado por mascota
  console.log("\n=== HISTORIAL CLÍNICO ACTUALIZADO ===");
  for (const mascota of registro.obtenerTodasLasMascotas()) {
    const historial = registro.obtenerHistorial(mascota);
    console.log(`Mascota: ${mascota} (${historial.obtenerTamanio()} atención/es)`);
    historial.recorrer((at) => {
      console.log(`  - [${at.hora}] ${at.motivo} | ${at.veterinario} | ${formatearPesos(at.costo)}`);
    });
  }
}

simularManana(llegadasSabado);