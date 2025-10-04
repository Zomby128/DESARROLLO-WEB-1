/*EJERCICIO 1: SISTEMA DE INVENTARIO DE TIENDA
let productos = ['laptop', 'mouse', 'teclado', 'monitor'];
let precios = [15000, 500, 800, 3000];

//Agregar un nuevo producto 'webcam' con precio 1200
productos.push('webcam');
precios.push('1200');
console.log("Stock actualizado: ", productos);
console.log("Precios actualizados: ", precios);

//Encontrar si existe el producto 'mouse' en el inventario
const findMouse = productos.includes('mouse');
console.log(" Hay mouse?", findeMouse);

//Obtener todos los productos que cuestan menos de 1000 pesos
const productosBaratos = productos.filter((producto, index) => precios[index] < 1000);
console.log("Productos menores a 1000", productosBaratos);


//Calcular el precio total de todos los productos
const promedio = precios.reduce((total, num) => total + num, 0);
console.log("Precio total", promedio);


*/

/*
//EJERCICIO 2: LISTA DE REPRODUCCION MUSICAL

//Estás creando una aplicación de música y necesitas manejar una playlist.
let playlist = ['Bohemian Rhapsody', 'Hotel California', 'Imagine', 'Yesterday'];

//Agregar ‘Stairway to Heaven’ al inicio de la playlist
playlist.unshift = ['Stairway to Heaven'];
console.log("Playlist actualizada: ", playlist);

//Eliminar la última canción de la lista
playlist.shift();
console.log("Se elimino la ultima cancion", playlist);

//Verificar si ‘Imagine’ está en la playlist
let buscar = playlist.includes('Imagine');

//Crear una nueva playlist solo con las canciones que tienen más de 8 caracteres
const playlistLarga = playlist.filter(cancion => cancion.length > 8);
console.log("Canciones largas (>8 chars):", playlistLarga);
console.log("La lista con canciones largas es: ", playlistLarga);
*/

//EJERCICIO 3: REGISTRO DE CALIFICACIONES

//La profe Xenia necesita procesar las calificaciones de sus estudiantes.
let calificaciones = [85, 92, 78, 96, 88, 73, 90, 87];

//Encontrar la calificacion mas alta.
const calificacionAlta = Math.max(...calificaciones);
console.log("La calificacion mas alta es: ", calificacionAlta);

//Verificar si todos los estudiantes aprobaron (calificacion >= 70)
let verificar = calificaciones.every(calificacion => calificacion >= 70);
console.log(verificar);

//Obtener solo las calificaciones sobresalientes (>=90)
// NO USAR EVERY PARA REVISAR Y OBTENER DATOS!!!!!!!
// RECUERDA QUE EXISTE FILTER!!!!!
let sobresalientesCali = calificaciones.filter(calificacion => calificacion >= 90);
console.log("Las calificaciones mas altas son: ", sobresalientesCali);

//Calcular el promedio de todas las calificaciones
let promedio = calificaciones.reduce((suma, calificacion) => suma + calificacion,0 / calificaciones.length);
console.log(promedio);


//EJERCICIO 4: ORGANIZADOR DE TAREAS

//Estás desarrollando una app de productividad para organizar tareas diarias.

let tareas = ['comprar víveres', 'llamar al dentista', 'terminar proyecto', 'hacer ejercicio'];

let completadas = [false, true, false, false];

/*
	•	Agregar una nueva tarea ‘revisar emails’

	•	Marcar la primera tarea como completada

	•	Obtener solo las tareas que NO están completadas

	•	Contar cuántas tareas faltan por completar


*/

/* Ejercicio 5: Catálogo de Libros
Una biblioteca digital necesita organizar su catálogo de libros.

let libros = [

    {titulo: 'Cien años de soledad', autor: 'García Márquez', año: 1967},

    {titulo: '1984', autor: 'George Orwell', año: 1949},

    {titulo: 'Don Quijote', autor: 'Cervantes', año: 1605},

    {titulo: 'El principito', autor: 'Saint-Exupéry', año: 1943}


];

Tareas:

	•	Agregar un nuevo libro: {titulo: ‘Rayuela’, autor: ‘Cortázar’, año: 1963}

	•	Encontrar el libro más antiguo

	•	Obtener todos los libros publicados después de 1950

	•	Crear un array solo con los títulos de todos los libros

*/