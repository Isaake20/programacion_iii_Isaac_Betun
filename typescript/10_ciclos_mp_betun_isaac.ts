// Autor: Isaac Betun - tema: Lionel Messi
const distanciasTiros: number[] = [18, -1, 25, 0, 30, 35, 40, -5, 11];

let golesDentroArea: number = 0;
let golesFueraArea: number = 0;
let tirosInvalidos: number = 0;

for (const distancia of distanciasTiros) {
    if (distancia < 0) {
        tirosInvalidos++;
        console.log(`Tiro inválido: ${distancia}`);
    } else if (distancia <= 18) {
        golesDentroArea++;
        console.log(`Gol dentro del área: ${distancia} m`);
    } else {
        golesFueraArea++;
        console.log(`Gol fuera del área: ${distancia} m`);
    }
}

console.log(`Total de goles dentro del área: ${golesDentroArea}`);
console.log(`Total de goles fuera del área: ${golesFueraArea}`);
console.log(`Total de tiros inválidos: ${tirosInvalidos}`);
