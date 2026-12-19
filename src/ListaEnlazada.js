const Nodo = require("./Nodo");

function _tamanoRecursivo(nodo) {
  if (nodo === null) {
    return 0;
  }
  return 1 + _tamanoRecursivo(nodo.siguiente);
}

function _costoTotalRecursivo(nodo) {
  if (nodo === null) {
    return 0;
  }
  const dato = nodo.dato;
  const costo =
    dato && typeof dato === "object"
      ? (dato.costo ?? dato.precio ?? 0)
      : 0;
  return costo + _costoTotalRecursivo(nodo.siguiente);
}

function _buscarRecursivo(nodo, condicion) {
  if (nodo === null) {
    return null;
  }
  if (condicion(nodo.dato)) {
    return nodo.dato;
  }
  return _buscarRecursivo(nodo.siguiente, condicion);
}

function _imprimirAlReves(nodo) {
  if (nodo === null) {
    return;
  }
  _imprimirAlReves(nodo.siguiente);
  console.log(nodo.dato);
}

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);

    if (this.cabeza === null) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }
    this.tamanio++;
  }

  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);

    if (this.cabeza === null) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza;
      this.cabeza = nuevo;
    }
    this.tamanio++;
  }

  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  aArreglo() {
    const elementos = [];
    this.recorrer((dato) => {
      elementos.push(dato);
    });
    return elementos;
  }

  estaVacia() {
    return this.tamanio === 0;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  buscar(condicion) {
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }

    return null;
  }

  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = actual.siguiente;
        actual.siguiente = nuevoNodo;

        if (actual === this.cola) {
          this.cola = nuevoNodo;
        }

        this.tamanio++;
        return true;
      }
      actual = actual.siguiente;
    }

    return false;
  }

  eliminar(condicion) {
    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        const datoEliminado = actual.dato;

        if (actual === this.cabeza) {
          this.cabeza = actual.siguiente;
          if (this.cabeza === null) {
            this.cola = null;
          }
        } else {
          anterior.siguiente = actual.siguiente;
          if (actual === this.cola) {
            this.cola = anterior;
          }
        }

        this.tamanio--;
        return datoEliminado;
      }

      anterior = actual;
      actual = actual.siguiente;
    }

    return null;
  }

  tamanoRecursivo() {
    return _tamanoRecursivo(this.cabeza);
  }

  costoTotalRecursivo() {
    return _costoTotalRecursivo(this.cabeza);
  }

  buscarRecursivo(condicion) {
    return _buscarRecursivo(this.cabeza, condicion);
  }

  imprimirAlReves() {
    _imprimirAlReves(this.cabeza);
  }
}

module.exports = ListaEnlazada;