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
