// Autor: Isaac Betun - tema: Lionel Messi
let lecturaGoles: any = "850";
lecturaGoles = 850;
lecturaGoles = true;
lecturaGoles = null;

let lecturaGoles2: any = "850";
lecturaGoles2 = 850;
let golesNuevos: number = 15;
const golesTotales = lecturaGoles2 + golesNuevos;
console.log(`Goles totales: ${golesTotales}`);
lecturaGoles2 = "850";
const golesTotales2 = lecturaGoles2 + golesNuevos;
console.log(`Goles totales (con any como string): ${golesTotales2}`);


const lecturaGoles3: unknown = "850";
if (typeof lecturaGoles3 === "string") {
    const golesTotales3 = parseInt(lecturaGoles3) + golesNuevos;
    console.log(`Goles totales: ${golesTotales3}`); // Goles totales: 865
} else {
    console.log("La lectura de goles no es un string válido.");
}

function lesionGrave(mensaje: string): never {
    throw new Error(mensaje);
}

const minutosJugados: number = 80;
const limiteMinutos: number = 90;
if (minutosJugados > limiteMinutos) {
    lesionGrave("¡Alerta! Messi superó el límite de minutos recomendado.");
}

console.log("El cuerpo técnico confirma que Messi está en buen estado físico.");
