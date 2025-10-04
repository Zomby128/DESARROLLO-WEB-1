//Ejercicio 1: Analisis de calificaciones
/*
const calificaciones = {
    matematicas: 85,
    historia: 92,
    ciencias: 78,
    arte: 95,
    educacionFisica: 88
};

// TODO
// 1. Mostrar todas las materias
const materias = Object.keys(calificaciones);
console.log("Materias:", materias);
// 2. Calcular el promedio de calificaciones
const score =Object.values(calificaciones);
const promedio = score.reduce((plus, calificacion) => plus + calificacion, 0) / score.length;
console.log("El promedio es:", promedio.toFixed(2));
// 3. Encontrar la materia con mejor calificación
const bestScore = Math.max(...score);
const bestClass = Object.entries(calificaciones).find(([materia, calificacion]) => calificacion === bestScore)[0];
console.log("La mejor calificacion:", bestClass, "con ", bestScore);
// 4. Contar cuántas materias tienen calificación >= 90
const epic = Object.values(calificaciones).filter(calificacion => calificacion >= 90).length;
console.log("Materias con 90+:", epic);
*/
//Ejercicio 2: Inventario de tienda
const tienda = {
 camisetas: 25,
 pantalones: 15,
 zapatos: 8,
 gorras: 12,
 chaquetas: 3
};
// TODO:
// 1. Mostrar productos con stock bajo (< 10)
console.log("Productos bajos en stock: ");
Object.entries(tienda).forEach(([product, stock]) => {
    if (stock < 10) {
        console.log(`${product}: ${stock} unidades`)
    }
});
// 2. Calcular el total de productos en inventario
const totalStock = Object.values(tienda).reduce((suma, stock) => suma + stock, 0);
console.log("El total en stock es: ", totalStock);
// 3. Mostrar cada producto con su estado de stock (alto/medio/bajo)
// 4. Crear un resumen del inventario