const Nodo = require("./Nodo");

class Pila {
  constructor() {
    this.tope = null;
    this.cantidad = 0;
  }

  apilar(dato) {
    const nuevoNodo = new Nodo(dato);
    nuevoNodo.siguiente = this.tope;
    this.tope = nuevoNodo;
    this.cantidad++;
  }

  desapilar() {
    if (this.estaVacia()) {
      return null;
    }
    const valor = this.tope.dato;
    this.tope = this.tope.siguiente;
    this.cantidad--;
    if (this.cantidad === 0) {
      this.tope = null;
    }
    return valor;
  }

  verTope() {
    if (this.estaVacia()) {
      return null;
    }
    return this.tope.dato;
  }

  estaVacia() {
    return this.cantidad === 0;
  }

  tamanio() {
    return this.cantidad;
  }
}

module.exports = Pila;
