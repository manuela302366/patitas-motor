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

## MiniReto 6: Urgencias primero

### 2. Cálculo manual del orden de atención y horas de inicio

**Reglas:**
- Un solo consultorio.
- Cada atención dura **20 minutos**.
- Las **urgencias** tienen prioridad sobre las consultas **generales**.
- Dentro de cada tipo se respeta el orden de llegada (FIFO).
- Solo se puede atender a una mascota que **ya haya llegado**.

**Traza minuto a minuto:**

- **8:00 (480):** Llega **Toby** (General). El consultorio está libre. Entra a las **8:00**, espera **0 min** y termina a las **8:20**.
- **8:05 (485):** Llega **Max** (General). Toby sigue en consulta. Max entra a la cola `generales`.
- **8:10 (490):** Llega **Luna** (Urgencia). Entra a la cola `urgencias`.
- **8:20 (500):** Termina **Toby**. Llega **Simón** (General) y entra a `generales` (detrás de Max). Como hay urgencia esperando (`Luna`), entra **Luna** a las **8:20**, espera **10 min** (8:10 a 8:20) y termina a las **8:40**.
- **8:25 (505):** Llega **Kira** (Urgencia). Entra a `urgencias`.
- **8:40 (520):** Termina **Luna**. Llega **Nala** (General) y entra a `generales` (detrás de Simón). Como hay urgencia esperando (`Kira`), entra **Kira** a las **8:40**, espera **15 min** (8:25 a 8:40) y termina a las **9:00**.
- **9:00 (540):** Termina **Kira** y el consultorio queda libre. En este mismo minuto llega **Rocky** (Urgencia) y entra a `urgencias`. Por prioridad, entra **Rocky** a las **9:00**, espera **0 min** y termina a las **9:20**.
- **9:20 (560):** Termina **Rocky**. No hay más urgencias; entra el primero de `generales` (**Max**, llegó 8:05) a las **9:20**, espera **75 min** (8:05 a 9:20) y termina a las **9:40**.
- **9:40 (580):** Termina **Max**. Entra **Simón** (General, llegó 8:20) a las **9:40**, espera **80 min** (8:20 a 9:40) y termina a las **10:00**.
- **10:00 (600):** Termina **Simón**. Entra **Nala** (General, llegó 8:40) a las **10:00**, espera **80 min** (8:40 a 10:00) y termina a las **10:20**.

**Resumen de la traza manual:**
- **Orden de atención:** Toby → Luna → Kira → Rocky → Max → Simón → Nala
- **Espera promedio Urgencias:** (10 + 15 + 0) / 3 = **8.33 min**
- **Espera promedio Generales:** (0 + 75 + 80 + 80) / 4 = **58.75 min**


 ### 6. Comparación con el cálculo manual (Síntoma, Hipótesis y Corrección)

Al comparar la primera versión del cálculo manual con la ejecución real de `src/simulacion.js`, los resultados difirieron en el turno de las `9:00`:

* **Síntoma:** En la traza manual inicial se atendió a **Max** a las `9:00` y a **Rocky** a las `9:20` (promedios: `15.00 min` urgencias y `53.75 min` generales), mientras que el programa atendió a **Rocky** a las `9:00` y a **Max** a las `9:20` (promedios: `8.33 min` urgencias y `58.75 min` generales).
* **Hipótesis:** En el cálculo manual inicial no se consideró la llegada de **Rocky** (`9:00`) antes de decidir quién pasaba al consultorio cuando **Kira** terminaba a esa misma hora (`9:00`).
* **Corrección:** En una simulación por eventos, cuando el reloj llega a las `9:00` (540 min), primero se libera el consultorio y se registran todas las llegadas con `llegadaMin <= 540` (ingresa **Rocky** a `urgencias`), y recién después se llama al siguiente respetando la prioridad. Por eso el programa es correcto y la traza manual quedó corregida con los valores reales: orden `Toby → Luna → Kira → Rocky → Max → Simón → Nala`, urgencias `8.33 min` y generales `58.75 min`.


## MiniReto 7 — Deshacer / Rehacer con Pila (`Patitas v0.1`)

### Decisión de estructura de datos y complejidad
* Se implementó la clase `Pila` basada en nodos enlazados (`Nodo`) manteniendo referencia directa al tope (`this.tope`) y al tamaño (`this.cantidad`).
* Las operaciones `apilar`, `desapilar`, `verTope`, `estaVacia` y `tamanio` operan en tiempo **$O(1)$** (y espacio $O(n)$ respecto al número de acciones almacenadas), ya que siempre insertan y extraen desde el tope sin recorrer ni desplazar elementos.
* `Editor` coordina `pilaDeshacer` y `pilaRehacer` sobre `RegistroClinico`: al ejecutar una nueva acción (`agregar` o `eliminar`), se registra en `pilaDeshacer` y se limpia `pilaRehacer` (`new Pila()`), evitando estados inconsistentes de rehacer tras ramificar el historial.

### Traza de validación (8 pasos — `pruebas/pruebasMiniReto7.js`)
1. `agregar A` -> Historial: `[A]` | deshacer: `1` | rehacer: `0`
2. `agregar B` -> Historial: `[A, B]` | deshacer: `2` | rehacer: `0`
3. `eliminar A` -> Historial: `[B]` | deshacer: `3` | rehacer: `0`
4. `deshacer` -> Historial: `[B, A]` | deshacer: `2` | rehacer: `1`
5. `deshacer` -> Historial: `[A]` | deshacer: `1` | rehacer: `2`
6. `rehacer` -> Historial: `[A, B]` | deshacer: `2` | rehacer: `1`
7. `agregar C` -> Historial: `[A, B, C]` | deshacer: `3` | rehacer: `0`
8. `rehacer` -> Historial: `[A, B, C]` | deshacer: `3` | rehacer: `0` (sin cambios al estar `pilaRehacer` vacía)[cite: 12]






| Estructura                         | Principio  | Uso en Patitas                                                      | Operaciones principales y complejidad                                                 |
| :--------------------------------- | :--------- | :------------------------------------------------------------------ | :------------------------------------------------------------------------------------ |
| `Cola` (`src/cola.js`)             | FIFO       | Colas de espera en `Recepcion` (`urgencias` y `generales`)          | `encolar`: O(1), `desencolar`: O(1), `estaVacia`: O(1)                                |
| `Pila` (`src/pila.js`)             | LIFO       | Historial de deshacer/rehacer en `Editor` (`pilaDeshacer`, `pilaRehacer`) | `apilar`: O(1), `desapilar`: O(1), `verTope`: O(1), `estaVacia`: O(1)                 |
| `ListaEnlazada` (`src/listaEnlazada.js`) | Secuencial | Historial clínico por mascota en `RegistroClinico`                  | `insertar`/`agregar`: O(1) o O(n) según extremo, `buscar`/`eliminar`: O(n), `recorrer`: O(n) |


## MiniReto 9 — Catálogo de servicios anidado (Recursión)

### Diseño de funciones recursivas
* **`contarServicios(categoria)`**
  * **Caso base:** `categoria.subcategorias` está vacía (`[]`) -> caso base implícito del `for...of`.
  * **Reducción:** llamar recursivamente a `contarServicios(sub)` sobre cada subcategoría.
  * **Combinación:** `categoria.servicios.length + suma de contarServicios(sub)`.
* **`listarCatalogo(categoria, nivel = 0)`**
  * **Caso base:** `categoria.subcategorias` está vacía -> imprime categoría y servicios con su sangría.
  * **Reducción:** invocar `listarCatalogo(sub, nivel + 1)` para cada subcategoría.
  * **Combinación:** imprimir encabezado con `"  ".repeat(nivel)`, servicios y subcategorías.
* **`profundidad(categoria)`**
  * **Caso base:** sin subcategorías -> profundidad `1`.
  * **Reducción:** calcular `profundidad(sub)` para cada subcategoría.
  * **Combinación:** `1 + Math.max(...profundidadesHijas)`.

### Traza de pila de llamadas: `contarServicios("Cirugías")`
1. `Cirugías` (0 propios) -> llama `Esterilización` y `Limpieza dental`
2. `Esterilización` (2 propios, sin hijos) -> retorna `2`
3. `Limpieza dental` (0 propios) -> llama `Con anestesia` -> retorna `1`
4. `Cirugías` combina: `0 + 2 + 1 = 3`

### Validación tras agregar "Oftalmología" en "Especializada"
* Servicios totales: `10` (antes `9`).

### MiniReto 10 — Error común: descuento en cada llamada recursiva
- **Subtotal Cirugías:** $780.000 (Esterilización: $630.000 + Limpieza dental: $150.000).
- **Cálculo correcto (descuento al final):** $780.000 × 0.9 = **$702.000**.
- **Error al descontar en cada nivel/rama:** si cada subcategoría aplica × 0.9 y el nodo padre vuelve a aplicar × 0.9 al acumulado (`(630.000×0.9 + 150.000×0.9) × 0.9`), el resultado baja a **$631.800** (20 % de descuento efectivo en vez de 10 %).
- **Motivo:** la recursión debe acumular valores base y delegar descuentos/reglas de cierre a la función principal.


| Operación | Tiempo iterativo | Memoria iterativa | Tiempo recursivo | Memoria recursiva (stack) | Decisión oficial |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Tamaño | `O(1)` * | `O(1)` | `O(n)` | `O(n)` | Iterativa (`obtenerTamanio()`) |
| Costo total | `O(n)` | `O(1)` | `O(n)` | `O(n)` | Iterativa / `recorrer` |
| Buscar | `O(n)` | `O(1)` | `O(n)` | `O(n)` | Iterativa (`buscar`) |
| Imprimir al revés | `O(n)` | `O(n)` (si usas pila/arreglo) | `O(n)` | `O(n)` | Recursiva solo en listas cortas; en producción, evitar stack overflow |