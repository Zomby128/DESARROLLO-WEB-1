//operaciones de acceso y modificacion

const computadora = {
    tipo: 'escritorio',
    modelo: 'asus',
    ram: 16,
    procesador: 'Intel i5'
}

//Acceso a propiedades
//notacion de punto
console.log(`${computadora.procesador}`);

//notacion de corchete
console.log(computadora['ram']);

//acceso dinamico
const prop = 'tipo'
console.log(computadora[prop]);

//Modificar propiedades

//cambiar el valor
computadora.ram = 32;

computadora['procesador'] = 'Intel i7';

//Agregar propiedades

computadora['color'] = 'rojo';
computadora.precio = '$9999.90';

console.log(computadora);

// Operaciones de copia y clonacion

//Copia superficial
//Object.assign
const computadora2 = Object.assign({},computadora);
console.log(computadora2)


//Eliminar propiedades
delete computadora.color;
delete computadora2.tipo;
//Copia con Spread operator ...
const computadoraCopiaSpread = {...computadora}
console.log(computadoraCopiaSpread)


/*const fruta = {
    nombre:'manzana',
    color: 'rojo',
    precio: '20',
    quimicos: false,
    nutrientes:{
        vitaminaC: false,
        folato: false,
        biotina: false
    }
}
//for in
for (let propiedad in fruta){
    console.log(`${propiedad} : ${fruta[propiedad]}`);
}
for (let nutriente in fruta.nutrientes){
    console.log(`${nutriente} : ${fruta[nutriente]}`);
}
*/
/*
for(let key in fruta){
    if(fruta.hasOwnProperty(key)){
        console.log(`${key} : ${fruta[key]}`)
    }
}*/