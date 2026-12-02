# Bitácora - Patitas Motor

## MiniReto 1: La consulta cero

### Diagrama de nodos de Lola
`cabeza -> [02/02 Vacunación anual] -> [15/03 Control de peso] -> [20/05 Limpieza dental] -> null`

### ¿Qué pasa si se pierde el enlace (`nodo1.siguiente = null`)?
`cabeza -> [02/02 Vacunación anual] -> null`

Al asignar `null` a `nodo1.siguiente`, se rompe la referencia hacia `nodo2`. Cuando el ciclo `while (actual !== null)` recorre la lista desde `cabeza`, solo lee el primer nodo y se detiene al encontrar `null`, perdiendo el acceso al resto del historial (`nodo2` y `nodo3`).