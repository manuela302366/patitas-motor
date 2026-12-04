const Nodo = require ("../src/Nodo");

const atencion1 ={
  fecha: "02/02",
  motivo:"Vacunación anual",
  veterinario:"Dra. Ríos",
  costo:85000,
}

const atencion2 ={
  fecha: "15/03",
  motivo:"Control de peso",
  veterinario:"Dr. Gómez",
  costo:40000,
}

const atencion3 ={
  fecha: "20/05",
  motivo:"Limpieza dental",
  veterinario:"Dra. Ríos",
  costo:150000,
}

//3.se crean los 3 nodos cada uno guarda una atencion
const nodo1 = new Nodo(atencion1);
const nodo2 = new Nodo(atencion2);
const nodo3 = new Nodo(atencion3);


//4.Enlazar los nodos manualmente en orden cronológico
nodo1.siguiente=nodo2;
nodo2.siguiente=nodo3;

//Guardar la referencia al primer nodo
const cabeza=nodo1;

//5.Recorrer la cadena e imprimir cada atención
console.log ("===historial médico de Lola(4 años)===")
let actual=cabeza                                                      //crea un puntero auxiliar (actual) que empieza parado en el primer nodo.
while (actual!== null) {                                              //Es un ciclo que significa: "mientras no hayamos llegado al vacío (null), sigue repitiendo".
const {fecha, motivo, veterinario, costo} = actual.dato;              //Saca esas cuatro propiedades de adentro de actual.dato y las convierte en variables sueltas
  console.log(`${fecha} | ${motivo} | ${veterinario} | $${costo.toLocaleString("es-CO")}`);
 actual= actual.siguiente;
}

//ecorrer nuevamente para calcular el costo total
console.log ("===costo total===")
let costoTotal = 0;                    //Crea un acumulador que empieza en cero.
actual = cabeza;                        //Como en el ciclo anterior actual terminó valiendo null, aquí lo devolvemos al inicio (cabeza) para recorrer la lista otra vez
while (actual !==null){                     ///Recorre cada nodo, suma actual.dato.costo dentro de costoTotal (que es el acumulador) y luego avanza al siguiente nodo.  
  costoTotal += actual.dato.costo;
  actual= actual.siguiente;
}

console.log(`Costo total: $${costoTotal.toLocaleString("es-CO")}`);

