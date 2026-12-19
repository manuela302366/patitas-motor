const ListaEnlazada = require("../estructuras/ListaEnlazada");
class RegistroClinico {
  constructor() {
    this.historiales = new Map();
  }

  registrarAtencion(mascota, atencion) {
    if (!this.historiales.has(mascota)) {
      this.historiales.set(mascota, new ListaEnlazada());
    }

    const historial = this.historiales.get(mascota);
    historial.agregarAlFinal(atencion);
    return historial;
  }

  obtenerHistorial(mascota) {
    return this.historiales.get(mascota) || null;
  }

  obtenerTodasLasMascotas() {
    return Array.from(this.historiales.keys());
  }

  eliminarAtencion(mascota, condicion) {
    const historial = this.historiales.get(mascota);
    if (!historial) {
      return null;
    }

    const predicado =
      typeof condicion === "function"
        ? condicion
        : (item) =>
            item === condicion ||
            (typeof item === "object" &&
              item !== null &&
              typeof condicion === "object" &&
              condicion !== null &&
              item.id !== undefined &&
              item.id === condicion.id) ||
            JSON.stringify(item) === JSON.stringify(condicion);

    return historial.eliminar(predicado);
  }
}

module.exports = RegistroClinico;
