// Autor: Isaac Betun - tema: Lionel Messi
console.log('Enumeraciones en TypeScript:');
enum Club {
    Barcelona = "Barcelona",
    PSG = "PSG",
    InterMiami = "Inter Miami"
}

const clubFavorito: Club = Club.Barcelona;
console.log(`El club favorito de Messi es: ${clubFavorito}`);

enum Posicion {
    Delantero = 1,
    Extremo,
    Mediapunta
}

const posicionActual: Posicion = Posicion.Delantero;
console.log(`La posición actual es: ${posicionActual} (${Posicion[posicionActual]})`);


console.log('Uniones en TypeScript:');
type Dorsal = number | string;

const dorsal1: Dorsal = 10;
console.log(`Dorsal 1: ${dorsal1}`);

const dorsal2: Dorsal = "30";
console.log(`Dorsal 2: ${dorsal2}`);

type ResultadoPartido = "victoria" | "empate" | "derrota";

const resultado1: ResultadoPartido = "victoria";
console.log(`Resultado 1: ${resultado1}`);

console.log('uniones de literal types en TypeScript:');
type PiernaHabil = "Izquierda" | "Derecha";

const pierna: PiernaHabil = "Izquierda";
console.log(`Pierna hábil de Messi: ${pierna}`);

type BalonesOro = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
const balones: BalonesOro = 8;
console.log(`Balones de Oro de Messi: ${balones}`);
