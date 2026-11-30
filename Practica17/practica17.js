

// =====================================
// 1. Arreglo inicial de tareas
// =====================================

/*
Cada tarea tiene:
- nombre: string
- prioridad: number (1 = alta, 2 = media, 3 = baja)
- completada: boolean
*/

const tareas = [
  { nombre: "Ir a la playa", prioridad: 1, completada: false },
  { nombre: "Estudiar JS", prioridad: 2, completada: true },
  { nombre: "Ver películas", prioridad: 3, completada: false }
];


// =====================================
// 2. Funciones
// =====================================

/*
TODO 1:
Crear una función que recorra el arreglo de tareas
y muestre en consola:
- nombre de la tarea
- estado: "Completada" o "Pendiente"
*/
function mostrarTareas(lista) {
    //Iniciamos un for que recorra el arreglo de tareas 
  for(let i = 0; i<lista.length; i++){
    //Mostramos en la consola el nombre de la tarea y su estado
    //En lugar de usar un if use un ternario para poder mostrar si la tarea esta terminada o pendiente
    console.log(lista[i].nombre + " -" + (lista[i].completada ? "Completada" : "Pendiente"));
  }
}


/*
TODO 2:
Crear una función flecha que retorne
solo las tareas completadas.
Usar filter.
*/
//Con filter filtramos el arreglo de tareas y solo devolvemos las tareas que si estan completadas
const obtenerCompletadas = (lista) => { return lista.filter(tarea => tarea.completada) //tarea.completada es true
};


/*
TODO 3:
Crear una función flecha que retorne
solo las tareas pendientes.
Usar filter.
*/
const obtenerPendientes = (lista) => { return lista.filter(tarea => !tarea.completada)//tarea.completada solo devolvera falso
    //porque con el ! traera lo contario de la condición (false)
  
};


/*
TODO 4:
Crear una función flecha que retorne
solo los nombres de las tareas.
Usar map.
*/
const obtenerNombres = (lista) => { return lista.map(tarea => tarea.nombre)
    //Con el map devolvemos un nuevo arreglo con los nombres de las tareas
  
};


/*
TODO 5:
Crear una función que retorne
el total de tareas.
*/
function contarTareas(lista) {
    return lista.length; //Devolvemos la longitud del arreglo que es igual a la cantidad de tareas
  
}


// =====================================
// 3. Objeto sistema
// =====================================

/*
TODO 6:
Completar los métodos usando this.tareas

- mostrarTareas: debe llamar a la función mostrarTareas
- mostrarCompletadas: debe usar obtenerCompletadas
- mostrarPendientes: debe usar obtenerPendientes
*/

const sistema = {
  tareas: tareas,
  //Metodos del objeto sistema que llaman a las funciones previamente creadas
  mostrarTareas: function() {
    console.log(mostrarTareas(this.tareas));
  },

  mostrarCompletadas: function() {
    console.log(obtenerCompletadas(this.tareas));

  },

  mostrarPendientes: function() {
    console.log(obtenerPendientes(this.tareas));
  }
};


// =====================================
// 4. Condicionales
// =====================================

/*
TODO 7:

- Si el arreglo tareas está vacío:
  mostrar "No hay tareas"
  

- Si todas las tareas están completadas:
  mostrar "Todas las tareas completadas"
*/

//If como lo vimos en clase
if(tareas.length === 0){
    console.log("No hay tareas");
}
//.every es una función que recorre el arreglo y ejecuta la función felcha que trae
//tarea.completada para confirmar si todas las tareas estan completas

if(tareas.every(tarea => tarea.completada)){
    console.log("Todas las tareas estan completas");
}else{
    console.log("No todas las tareas estan completas");
}

//Con un for si no queremos usar .every ------------------------------------------------
let c = 0
for(let i = 0; i<tareas.length; i++){
    if(tareas[i].completada === true){
        c++
    }
}

if(c === tareas.length){
    console.log("Todas las tareas estan completas");
}else{
    console.log("No todas las tareas estan completas");
}
//--------------------------------------------------------------------
// =====================================
// 5. Switch
// =====================================

/*
TODO 8:

Usar la variable opcion para ejecutar:

1 -> mostrar todas las tareas
2 -> mostrar tareas completadas
3 -> mostrar tareas pendientes
default -> mostrar "Opción inválida"
*/

const opcion = 1;

switch (opcion) {
  case 1:
     mostrarTareas(tareas);
    break;

  case 2:
    console.log("Tareas completadas: ", obtenerCompletadas(tareas));
    break;

  case 3:
    console.log("Tareas pendientes: ", obtenerPendientes(tareas)); 
    break;

  default:
    console.log("Opción inválida");
}


// =====================================
// 6. Pruebas
// =====================================

/*
TODO 9:

Llamar funciones para comprobar que todo funciona correctamente.
Usar console.log donde sea necesario.
*/
console.log("-----------------Mostrar Tareas-----------------");
mostrarTareas(tareas);
console.log("-----------------Obtener Tareas Completadas-----------------");
console.log("Tareas completadas: ", obtenerCompletadas(tareas)); 
console.log("-----------------Obtener Tareas Pendientes-----------------");  
console.log("Tareas pendientes: ", obtenerPendientes(tareas));
console.log("-----------------Contar Tareas-----------------");
console.log("Total de tareas: ", contarTareas(tareas));    
console.log("-----------------Obtener Nombres de Tareas-----------------");
console.log("Nombres de las tareas: ", obtenerNombres(tareas));
console.log("-----------------Imprimir sistema-----------------");
console.log(sistema);
console.log("-----------------Función mostrarTarea-----------------");
sistema.mostrarTareas(tareas);
console.log("-----------------Función obtenerCompletadas-----------------");
sistema.mostrarCompletadas(tareas);
console.log("-----------------Función obtenerPendientes-----------------");
sistema.mostrarPendientes(tareas);