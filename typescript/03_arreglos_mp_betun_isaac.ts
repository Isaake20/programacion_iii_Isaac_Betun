// Autor: Isaac Betun - tema: Lionel Messi
const goles: number[] = [672, 32, 106, 1];
console.log("Goles por club (Barcelona, PSG, Argentina, otros):", goles);

const clubes: Array<string> = ["Barcelona", "PSG", "Inter Miami"];
console.log("Clubes de Messi:", clubes);

const balonesOro: boolean[] = [true, true, false];
console.log("Arreglo de booleanos:", balonesOro);

// Accediendo a elementos del arreglo
console.log("Goles con el Barcelona:", goles[0]);
console.log("Segundo club:", clubes[1]);
console.log("Tercer valor booleano:", balonesOro[2]);

// Modificando elementos del arreglo
goles[3] = 40;
console.log("Arreglo de goles modificado:", goles);

// Incluir un nuevo elemento al arreglo
clubes.push("Newell's Old Boys");
console.log("Arreglo de clubes modificado:", clubes);

// Eliminando un elemento del arreglo
balonesOro.pop();
console.log("Arreglo de booleanos modificado:", balonesOro);

// Longitud del arreglo
console.log("Longitud del arreglo de goles:", goles.length);
console.log("Longitud del arreglo de clubes:", clubes.length);
console.log("Longitud del arreglo de booleanos:", balonesOro.length);

type Titulo = {
    id: number;
    nombre: string;
    anio: number;
    conArgentina: boolean;
};

const titulo1: Titulo = { id: 1, nombre: "Copa del Mundo", anio: 2022, conArgentina: true };
console.log("Título 1:", titulo1);

const titulo2: Titulo = { id: 2, nombre: "Champions League", anio: 2015, conArgentina: false };
console.log("Título 2:", titulo2);

const titulo3: Titulo = { id: 3, nombre: "Copa América", anio: 2021, conArgentina: true };
console.log("Título 3:", titulo3);

const titulos: Titulo[] = [titulo1, titulo2, titulo3];
console.log("Arreglo de títulos:", titulos);

const vitrina: Array<Titulo> = [
    { id: 1, nombre: "Finalissima", anio: 2022, conArgentina: true },
    { id: 2, nombre: "Ligue 1", anio: 2023, conArgentina: false },
    { id: 3, nombre: "Leagues Cup", anio: 2023, conArgentina: false },
];

console.log("Vitrina de títulos:", vitrina);
if (vitrina.length > 0) {
    console.log("Primer título de la vitrina:", vitrina[0]);
    console.log("Segundo título de la vitrina:", vitrina[1]);
    console.log("Tercer título de la vitrina:", vitrina[2]);
} else {
    console.log("La vitrina está vacía.");
}

// Accediendo a propiedades de objetos dentro del arreglo
console.log("Nombre del primer título:", vitrina[0]?.nombre);
console.log("Año del segundo título:", vitrina[1]?.anio);
console.log("¿El tercero fue con Argentina?:", vitrina[2]?.conArgentina);
console.log("Nombre del primer título:", vitrina[0]?.nombre ?? "No existe");

// Filtrando títulos con Argentina
const titulosArgentina: Titulo[] = titulos.filter(titulo => titulo.conArgentina);
console.log("Títulos con Argentina:", titulosArgentina);

// Mapeando nombres de títulos
const nombresTitulos: string[] = vitrina.map(titulo => titulo.nombre);
console.log("Nombres de los títulos:", nombresTitulos);
