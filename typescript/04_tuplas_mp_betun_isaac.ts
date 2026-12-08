// Autor: Isaac Betun - tema: Lionel Messi
type Marcador = [number, number];
const finalMundial: Marcador = [3, 3];
console.log("Final Mundial 2022 (Argentina - Francia):", finalMundial);

const finalCopaAmerica: Marcador = [1, 0];
console.log("Final Copa América 2021 (Argentina - Brasil):", finalCopaAmerica);

// Accediendo a elementos de la tupla
console.log("Goles de Argentina:", finalMundial[0]);
console.log("Goles de Francia:", finalMundial[1]);

// Modificando elementos de la tupla (penales)
finalMundial[0] = 4;
finalMundial[1] = 2;
console.log("Tanda de penales:", finalMundial);

// Longitud de la tupla
console.log("Longitud de la tupla:", finalMundial.length);

type ColoresArgentina = [string, string, string];
const bandera: ColoresArgentina = ["celeste", "blanco", "celeste"];
console.log("Bandera:", bandera);

console.log("Franja superior:", bandera[0]);
console.log("Franja central:", bandera[1]);
console.log("Franja inferior:", bandera[2]);

const dato: [string, number] = ["Dorsal", 10];
console.log("Tupla dato:", dato);

console.log("etiqueta:", dato[0]);
console.log("valor:", dato[1]);

dato[0] = "Balones de Oro";
dato[1] = 8;
console.log("Tupla dato modificada:", dato);

const golesTemporada: number = 50;
const partidosJugados: number = 60;
const promedioResultado: [number, string] = partidosJugados === 0
    ? [0, 'Error: División por cero']
    : [golesTemporada / partidosJugados, 'exitoso'];
const [promedio, error] = promedioResultado;
if (error !== 'exitoso') {
    console.log('error:', error);
}
console.log('promedio de goles por partido:', promedio);
