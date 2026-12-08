type perfil = {
    nombre: string;
    edad: number;
    correo?: string; 
    activo: boolean;
};

const perfil1: perfil = {
    nombre: "Juan",
    edad: 30,
    correo: "juan@example.com",
    activo: true
};
console.log(`Perfil 1: ${perfil1.nombre}, ${perfil1.edad}, años, ${perfil1.correo}, Activo: ${perfil1.activo}`);

interface Producto {
    id: number;
    nombre: string;
    precio: number;
    disponible: boolean;
}

const producto1: Producto = {
    id: 1,
    nombre: "Monitor",
    precio: 500,
    disponible: true
};
console.log(`Producto 1: ${producto1.nombre}, Precio: ${producto1.precio}, Disponible: ${producto1.disponible}`);

const producto2: Producto = {
    id: 2,
    nombre: "Impresora",
    precio: 300,
    disponible: false
};
console.log(`Producto 2: ${producto2.nombre}, Precio: ${producto2.precio}, Disponible: ${producto2.disponible}`);

const productos: Array<Producto> = [producto1, producto2];
console.log("lista de productos:");
productos.forEach(producto => {
    console.log(`ID: ${producto.id}, Nombre: ${producto.nombre}, Precio: ${producto.precio}, Disponible: ${producto.disponible}`);
});