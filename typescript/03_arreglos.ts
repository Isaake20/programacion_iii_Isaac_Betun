const numeros: number[] = [1, 2, 3, 4, 5];
console.log("Arreglo de números:", numeros);

const nombres: Array<string> = ["Juan", "María", "Pedro"];
console.log("Arreglo de nombres:", nombres);

const booleanos: boolean[] = [true, false, true];
console.log("Arreglo de booleanos:", booleanos);

// Accediendo a elementos del arreglo
console.log("Primer número:", numeros[0]);
console.log("Segundo nombre:", nombres[1]);
console.log("Tercer valor booleano:", booleanos[2]);

// Modificando elementos del arreglo
numeros[2] = 10;
console.log("Arreglo de números modificado:", numeros);

//Incluir un nuevo elemento al arreglo
nombres.push("Ana");
console.log("Arreglo de nombres modificado:", nombres);

// Eliminando un elemento del arreglo
booleanos.pop();
console.log("Arreglo de booleanos modificado:", booleanos);

// Longitud del arreglo
console.log("Longitud del arreglo de números:", numeros.length);
console.log("Longitud del arreglo de nombres:", nombres.length);
console.log("Longitud del arreglo de booleanos:", booleanos.length);

type Producto = {
    id: number;
    nombre: string;
    precio: number;
    disponible: boolean;
};

const producto1: Producto = { id: 1, nombre: "Monitor", precio: 500, disponible: true };
console.log("Producto 1:", producto1);

const producto2: Producto = { id: 2, nombre: "Impresora", precio: 300, disponible: false };
console.log("Producto 2:", producto2);

const producto3: Producto = { id: 3, nombre: "Teclado", precio: 50, disponible: true };
console.log("Producto 3:", producto3);

const productos: Producto[] = [producto1, producto2, producto3];
console.log("Arreglo de productos:", productos);

const catalogo: Array<Producto> = [
    { id: 1, nombre: "Camiseta", precio: 19.99, disponible: true },
    { id: 2, nombre: "Pantalón", precio: 25.99, disponible: false },
    { id: 3, nombre: "Zapatos", precio: 45.99, disponible: true },
];

console.log("Catálogo de productos:", catalogo);
if (catalogo.length > 0) {
    console.log("Primer producto del catálogo:", catalogo[0]);
    console.log("Segundo producto del catálogo:", catalogo[1]);
    console.log("Tercer producto del catálogo:", catalogo[2]);
} else {
    console.log("El catálogo está vacío.");
}

// Accediendo a propiedades de objetos dentro del arreglo
// Accediendo a propiedades de objetos dentro del arreglo
console.log("Nombre del primer producto:", catalogo[0]?.nombre);
console.log("Precio del segundo producto:", catalogo[1]?.precio);
console.log("Disponibilidad del tercer producto:", catalogo[2]?.disponible);
console.log("Nombre del primer producto:", catalogo[0]?.nombre ?? "No existe");

// Filtrando productos disponibles
const productosDisponibles: Producto[] = catalogo.filter(producto => producto.disponible);
console.log("Productos disponibles:", productosDisponibles);

// Mapeando nombres de productos
const nombresProductos: string[] = catalogo.map(producto => producto.nombre);
console.log("Nombres de los productos:", nombresProductos);