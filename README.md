# Patitas — Motor Clínico v0.1

Sistema base para gestionar los historiales clínicos de las mascotas de la clínica veterinaria **Patitas**, construido con estructuras de datos implementadas desde cero en Node.js (sin arreglos ni estructuras preconstruidas para los historiales)[cite: 3, 4].

## Estructuras y archivos

- `src/Nodo.js`: representa un nodo individual con `dato` y referencia `siguiente`.
- `src/ListaEnlazada.js`: lista simplemente enlazada con `cabeza`, `cola` y `tamanio`, con inserción en $O(1)$ al inicio y al final, recorrido, búsqueda (`buscar`), inserción intermedia (`insertarDespuesDe`) y eliminación (`eliminar`)[cite: 4].
- `src/RegistroClinico.js`: agrupa un historial (`ListaEnlazada`) por mascota usando un `Map` indexado por el nombre de la mascota[cite: 4].
- `src/reporte.js`: carga las atenciones registradas e imprime el historial cronológico, cantidad de atenciones, costo total y última vacunación de cada mascota[cite: 4].
- `bitacora.md`: diagramas de nodos y punteros, casos borde, complejidades y tabla comparativa entre lista enlazada y arreglo[cite: 4].

## Cómo ejecutar el proyecto

Desde la carpeta raíz del proyecto en la terminal:

```bash
node src/reporte.js


# Patitas Motor (v0.2)

Motor de recepción y registro clínico veterinario que integra colas de prioridad, pilas para deshacer/rehacer y listas enlazadas para historiales.

## Novedades en v0.2
- Integración de `Recepcion`, `RegistroClinico` y `Editor` en `src/simulacion.js`.
- Registro automático de cada atención terminada en el historial de la mascota mediante `editor.agregar(...)`.
- Simulación y corrección de errores de recepción usando `editor.deshacer()`.
- Validación segura al intentar llamar al siguiente paciente con la sala vacía.
- Reporte final con orden de atención, horas, esperas promedio e historial clínico actualizado.

## Cómo ejecutar la simulación
```bash
node src/simulacion.js


# Patitas Motor (v1.0)

Motor clínico veterinario en Node.js construido con estructuras de datos propias (sin usar arreglos como estructura principal de historiales, colas o pilas).

## Estructura del proyecto
- `src/estructuras/`: `Nodo.js`, `ListaEnlazada.js`, `cola.js`, `pila.js`
- `src/dominio/`: `catalogo.js`, `catalogoRecursivo.js`, `Recepcion.js`, `RegistroClinico.js`, `Editor.js`, `reporte.js`, `simulacion.js`
- `pruebas/`: suite unificada `todo.js` y pruebas de retos anteriores
- `demo.js`: demostración integrada de las 5 funcionalidades principales

## Ejecución
```powershell
node demo.js
node pruebas/todo.js