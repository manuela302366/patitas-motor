# Bitácora - Patitas Motor

## MiniReto 1: La consulta cero

### Diagrama de nodos de Lola
`cabeza -> [02/02 Vacunación anual] -> [15/03 Control de peso] -> [20/05 Limpieza dental] -> null`

### ¿Qué pasa si se pierde el enlace (`nodo1.siguiente = null`)?
`cabeza -> [02/02 Vacunación anual] -> null`

Al asignar `null` a `nodo1.siguiente`, se rompe la referencia hacia `nodo2`. Cuando el ciclo `while (actual !== null)` recorre la lista desde `cabeza`, solo lee el primer nodo y se detiene al encontrar `null`, perdiendo el acceso al resto del historial (`nodo2` y 

## MiniReto 2 — Referencias que cambian (6 casos)

### Agregar al final — `agregarAlFinal(dato)` (O(1))
1. **Lista vacía** (`cabeza = null`, `cola = null`, `tamanio = 0`):
   - `cabeza` -> `[nuevo]`
   - `cola` -> `[nuevo]`
   - `nuevo.siguiente = null`
   - `tamanio`: `0 -> 1`
   - Esquema: `cabeza -> [nuevo] <- cola`

2. **Lista con 1 nodo** (`cabeza -> [A] <- cola`, `tamanio = 1`):
   - `cola.siguiente = [nuevo]`
   - `cola` se mueve a `[nuevo]`
   - `cabeza` sigue en `[A]`
   - `tamanio`: `1 -> 2`
   - Esquema: `cabeza -> [A] -> [nuevo] <- cola`

3. **Lista con varios nodos** (`cabeza -> [A] -> [B] <- cola`, `tamanio = 2`):
   - `cola.siguiente = [nuevo]`
   - `cola` se mueve a `[nuevo]`
   - `cabeza` no cambia
   - `tamanio`: `2 -> 3`
   - Esquema: `cabeza -> [A] -> [B] -> [nuevo] <- cola`

### Agregar al inicio — `agregarAlInicio(dato)` (O(1))
1. **Lista vacía** (`cabeza = null`, `cola = null`, `tamanio = 0`):
   - `cabeza` -> `[nuevo]`
   - `cola` -> `[nuevo]`
   - `nuevo.siguiente = null`
   - `tamanio`: `0 -> 1`
   - Esquema: `cabeza -> [nuevo] <- cola`

2. **Lista con 1 nodo** (`cabeza -> [A] <- cola`, `tamanio = 1`):
   - `nuevo.siguiente = cabeza` (`[A]`)
   - `cabeza` se mueve a `[nuevo]`
   - `cola` sigue en `[A]`
   - `tamanio`: `1 -> 2`
   - Esquema: `cabeza -> [nuevo] -> [A] <- cola`

3. **Lista con varios nodos** (`cabeza -> [A] -> [B] <- cola`, `tamanio = 2`):
   - `nuevo.siguiente = cabeza` (`[A]`)
   - `cabeza` se mueve a `[nuevo]`
   - `cola` sigue en `[B]`
   - `tamanio`: `2 -> 3`
   - Esquema: `cabeza -> [nuevo] -> [A] -> [B] <- cola`

      ## MiniReto 3 — Casos de eliminación

   ### 1. Eliminar la cabeza
   Antes:
   cabeza -> [A] -> [B] -> [C] -> null   (cola = C, tamanio = 3)

   Después de eliminar [A]:
   cabeza -> [B] -> [C] -> null   (cola = C, tamanio = 2)

   - `cabeza` pasa a `cabeza.siguiente` (`B`).
   - Si era el único nodo (`cabeza === cola`), `cabeza = null` y `cola = null`.
   - `tamanio` disminuye en 1.

   ### 2. Eliminar un nodo intermedio
   Antes:
   cabeza -> [A] -> [B] -> [C] -> null   (cola = C, tamanio = 3)

   Después de eliminar [B]:
   cabeza -> [A] --------> [C] -> null   (cola = C, tamanio = 2)

   - `anterior.siguiente = actual.siguiente`.
   - `cabeza` y `cola` no cambian.
   - `tamanio` disminuye en 1.

   ### 3. Eliminar la cola
   Antes:
   cabeza -> [A] -> [B] -> [C] -> null   (cola = C, tamanio = 3)

   Después de eliminar [C]:
   cabeza -> [A] -> [B] -> null          (cola = B, tamanio = 2)

   - `anterior.siguiente = null`.
   - `cola = anterior`.
   - `tamanio` disminuye en 1.

## Complejidad temporal de las operaciones (`ListaEnlazada`)

| Operación | Complejidad | Motivo |
| :--- | :---: | :--- |
| `agregarAlInicio(dato)` | $O(1)$ | Actualiza directamente `nuevo.siguiente` y `this.cabeza` (y `this.cola` si estaba vacía). |
| `agregarAlFinal(dato)` | $O(1)$ | Accede directo a `this.cola` para enlazar el nuevo nodo y actualizar la referencia. |
| `estaVacia()` | $O(1)$ | Solo compara `this.tamanio === 0`. |
| `obtenerTamanio()` | $O(1)$ | Retorna el contador almacenado `this.tamanio`. |
| `recorrer(callback)` / `aArreglo()` | $O(n)$ | Visita cada nodo desde `cabeza` hasta `null` una vez. |
| `buscar(condicion)` | $O(n)$ | En el peor caso recorre toda la lista hasta encontrar el dato o llegar a `null`. |
| `insertarDespuesDe(condicion, dato)` | $O(n)$ | Requiere buscar el nodo que cumple la condición desde `cabeza`; el enlace en sí es $O(1)$. |
| `eliminar(condicion)` | $O(n)$ | Debe avanzar con `anterior` y `actual` hasta hallar el nodo a quitar; si es la cola, llega hasta el penúltimo nodo. |

## ¿Por qué eliminar la cola en una lista simplemente enlazada requiere recorrerla?

En una lista simplemente enlazada cada `Nodo` solo guarda una referencia hacia adelante (`siguiente`) y no conoce a su nodo `anterior`. Aunque la clase mantenga una referencia directa a `this.cola`, eliminar el último nodo exige dos cosas:

1. **Encontrar el penúltimo nodo** para hacer que su puntero `siguiente` pase a `null` y no apunte a un nodo eliminado.
2. **Reasignar `this.cola`** a ese penúltimo nodo para que la lista siga siendo válida.

Como no podemos retroceder desde `this.cola` hacia atrás, debemos recorrer la lista desde `this.cabeza` manteniendo `anterior` y `actual` hasta llegar al final, lo que toma tiempo lineal $O(n)$ en el peor caso (cuando la lista tiene $n$ elementos).

## Complejidad de las operaciones

* `agregarAlInicio(dato)`: $O(1)$ en tiempo, porque enlaza directamente al inicio y actualiza `cabeza` (y `cola` si estaba vacía).
* `agregarAlFinal(dato)`: $O(1)$ en tiempo, porque accede directo a `cola` para enlazar el nuevo nodo y actualizar la referencia.
* `recorrer(callback)` / `aArreglo()`: $O(n)$ en tiempo, porque visita cada nodo desde `cabeza` hasta `null`.
* `buscar(condicion)`: $O(n)$ en el peor caso, ya que debe recorrer nodo por nodo hasta encontrar la coincidencia o llegar al final.
* `insertarDespuesDe(condicion, dato)`: $O(n)$ en el peor caso para ubicar el nodo que cumple la condición; el ajuste de punteros en sí es $O(1)$.
* `eliminar(condicion)`: $O(n)$ en el peor caso, porque avanza con `anterior` y `actual` hasta hallar el nodo a eliminar.

## ¿Por qué eliminar la cola en una lista simplemente enlazada requiere recorrerla?

En una lista simplemente enlazada cada nodo solo guarda la referencia `siguiente` hacia adelante y no tiene enlace hacia atrás (`anterior`). Aunque exista una referencia directa a `this.cola`, al eliminar el último nodo hay que ubicar el **penúltimo nodo** para cambiar su `siguiente` a `null` y convertirlo en la nueva `cola`. Como no se puede retroceder desde `this.cola`, hay que recorrer desde `this.cabeza` hasta el nodo anterior al final, lo que toma tiempo $O(n)$.

## Comparativa: ListaEnlazada vs. Arreglo

| Operación | `ListaEnlazada` (cabeza + cola) | Arreglo (`Array`) |
| :--- | :---: | :---: |
| Agregar al final | $O(1)$ | $O(1)$ amortizado |
| Agregar al inicio | $O(1)$ | $O(n)$ |
| Acceder a la atención número $k$ | $O(n)$ | $O(1)$ |
| Buscar | $O(n)$ | $O(n)$ |
| Eliminar la primera | $O(1)$ | $O(n)$ |



## MiniReto 5 — Sala de espera (`Cola` FIFO)

### Diagrama tras encolar a Lola, Toby, Mía y desencolar una vez

1. Después de encolar a Lola, Toby y Mía:
   `frente -> [Lola] -> [Toby] -> [Mía] -> null` (`final` apunta a `[Mía]`)

2. Después de desencolar una vez (sale Lola):
   `frente -> [Toby] -> [Mía] -> null` (`final` sigue apuntando a `[Mía]`)


### Complejidad y comparación: `Cola` (nodos) vs. Arreglo (`push` / `shift`)

| Operación | `Cola` (frente + final) | Arreglo (`push` / `shift`) |
| :--- | :---: | :---: |
| Encolar (`encolar` / `push`) | $O(1)$ | $O(1)$ amortizado |
| Desencolar (`desencolar` / `shift`) | $O(1)$ | $O(n)$ |
| Ver frente (`verFrente` / `arr[0]`) | $O(1)$ | $O(1)$ |
| Tamaño (`tamanio` / `arr.length`) | $O(1)$ | $O(1)$ |

**Explicación de la diferencia:** En una cola enlazada con referencias a `frente` y `final`, sacar el primer elemento (`desencolar`) consiste simplemente en pasar `this.frente = this.frente.siguiente` y ajustar `this.final` a `null` si queda vacía, lo que toma tiempo constante $O(1)$. En cambio, en un arreglo, `shift()` elimina la posición `0` y desplaza todos los demás elementos una posición hacia la izquierda para reindexarlos, tomando $O(n)$ por cada operación y volviéndose $O(n^2)$ acumulado al desencolar $n$ elementos.

Operación	                        Cola (nodos con frente y final)	  Arreglo (push / shift)
Encolar (encolar / push)	         $O(1)$	                          $O(1)$ amortizado
Desencolar (desencolar / shift)  	$O(1)$	                          $O(n)$
Ver frente (verFrente / arr[0])	   $O(1)$	                          $O(1)$
Tamaño (tamanio / arr.length)     	$O(1)$                             $O(1)$