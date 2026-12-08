// Autor: Isaac Betun - tema: Lionel Messi
type perfil = {
    nombre: string;
    edad: number;
    apodo?: string;
    activo: boolean;
};

const perfil1: perfil = {
    nombre: "Lionel Messi",
    edad: 39,
    apodo: "La Pulga",
    activo: true
};
console.log(`Perfil 1: ${perfil1.nombre}, ${perfil1.edad} años, ${perfil1.apodo}, Activo: ${perfil1.activo}`);

interface Camiseta {
    id: number;
    equipo: string;
    precio: number;
    disponible: boolean;
}

const camiseta1: Camiseta = {
    id: 1,
    equipo: "Argentina",
    precio: 120,
    disponible: true
};
console.log(`Camiseta 1: ${camiseta1.equipo}, Precio: ${camiseta1.precio}, Disponible: ${camiseta1.disponible}`);

const camiseta2: Camiseta = {
    id: 2,
    equipo: "Barcelona",
    precio: 100,
    disponible: false
};
console.log(`Camiseta 2: ${camiseta2.equipo}, Precio: ${camiseta2.precio}, Disponible: ${camiseta2.disponible}`);

const camisetas: Array<Camiseta> = [camiseta1, camiseta2];
console.log("lista de camisetas:");
camisetas.forEach(camiseta => {
    console.log(`ID: ${camiseta.id}, Equipo: ${camiseta.equipo}, Precio: ${camiseta.precio}, Disponible: ${camiseta.disponible}`);
});
