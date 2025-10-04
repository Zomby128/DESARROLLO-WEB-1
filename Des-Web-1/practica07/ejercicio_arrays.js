//Sistema de E-commerce: Carrito de Compras
//Contexto: Estás desarrollando la funcionalidad del carrito de compras para una tienda en línea. Necesitas gestionar productos, calcular totales, aplicar descuentos y manejar el inventario.

//Datos iniciales:
let productos = [
{id: 1, nombre: "Laptop Gaming", precio: 25000, categoria: "tecnologia", stock: 5},
{id: 2, nombre: "Auriculares", precio: 1500, categoria: "tecnologia", stock: 15},
{id: 3, nombre: "Cafetera", precio: 2500, categoria: "hogar", stock: 8},
{id: 4, nombre: "Libro JavaScript", precio: 450, categoria: "libros", stock: 20},
{id: 5, nombre: "Silla Ergonómica", precio: 3500, categoria: "oficina", stock: 3}
];

let carrito = [
{productoId: 1, cantidad: 1},
{productoId: 2, cantidad: 2},
{productoId: 4, cantidad: 3}
];


//Tareas a resolver:
//1. Calcular el total del carrito incluyendo todos los productos
function calcularTotalProductos (productos, carrito){
    return carrito.reduce((total, item) => {
        const producto = productos.find(product => product.id === item.productoId)
        return total + (producto.precio * item.cantidad)
    },0);
}
console.log(calcularTotalProductos.productos.carrito);

//2. Aplicar un descuento del 15% si el total supera los $5000

function aplicarDescuento (total){
    return total > 5000 ? total*0.15 : total
}

//3. Verificar si hay suficiente stock para todos los productos del carrito


//4. Generar un resumen detallado de la compra


//5. Encontrar el producto más caro en el carrito

/*
Pista:
Usa map() para combinar datos, reduce() para calcular 
totales, y every() para verificar condiciones.
*/