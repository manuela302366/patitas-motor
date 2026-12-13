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