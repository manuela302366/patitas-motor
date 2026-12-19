const Pila = require("../estructuras/pila");
const RegistroClinico = require("./RegistroClinico");

class Editor {
  constructor(registroClinico = new RegistroClinico()) {
    this.registro = registroClinico;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);

    this.pilaDeshacer.apilar({
      tipo: "AGREGAR",
      mascota,
      atencion,
    });

    this.pilaRehacer = new Pila();
  }

  eliminar(mascota, condicion) {
    const eliminada = this.registro.eliminarAtencion(mascota, condicion);
    if (!eliminada) {
      return null;
    }

    this.pilaDeshacer.apilar({
      tipo: "ELIMINAR",
      mascota,
      atencion: eliminada,
    });

    this.pilaRehacer = new Pila();
    return eliminada;
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      return false;
    }

    const accion = this.pilaDeshacer.desapilar();

    if (accion.tipo === "AGREGAR") {
      this.registro.eliminarAtencion(accion.mascota, accion.atencion);
    } else if (accion.tipo === "ELIMINAR") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    }

    this.pilaRehacer.apilar(accion);
    return true;
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      return false;
    }

    const accion = this.pilaRehacer.desapilar();

    if (accion.tipo === "AGREGAR") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    } else if (accion.tipo === "ELIMINAR") {
      this.registro.eliminarAtencion(accion.mascota, accion.atencion);
    }

    this.pilaDeshacer.apilar(accion);
    return true;
  }
}

module.exports = Editor;
