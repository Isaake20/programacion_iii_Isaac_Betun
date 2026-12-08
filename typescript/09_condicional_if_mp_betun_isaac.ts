// Autor: Isaac Betun - tema: Lionel Messi
const goles: number = 30;
const asistencias: number = 20;
const regates: number = 90;

const rendimiento: number = goles + asistencias + regates;

let clasificacion: "Bajo" | "Medio" | "Alto" | "Balón de Oro";

if (rendimiento < 50) {
    clasificacion = "Bajo";
} else if (rendimiento >= 50 && rendimiento < 100) {
    clasificacion = "Medio";
} else if (rendimiento >= 100 && rendimiento < 130) {
    clasificacion = "Alto";
} else {
    clasificacion = "Balón de Oro";
}

console.log(`Rendimiento: ${rendimiento}, Clasificación: ${clasificacion}`);

const energia: number = 100;
const desgastePartido: number = 60;
const reservaMinima: number = 30;

const estadoFisico: string = energia - desgastePartido >= reservaMinima
    ? "Puede jugar el siguiente partido"
    : "Necesita descanso";
console.log(`Estado físico: ${estadoFisico}`);

const dorsalAsignado: number | null = null;

const dorsalPorDefecto: number = 10;

const dorsalFinal: number = dorsalAsignado ?? dorsalPorDefecto;
console.log(`Dorsal final: ${dorsalFinal}`);
