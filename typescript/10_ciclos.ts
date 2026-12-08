const lecturasRadar: number[] = [450, -1, 788, 0, 1200, 1500, 2000, -50, 650];

let objetivosValidos: number = 0;
let objetivosEnAlcance: number = 0;
let lecturasInvalidas: number = 0;

for (const distancia of lecturasRadar) {
    if (distancia < 0) {
        lecturasInvalidas++;
        console.log(`Lectura inválida: ${distancia}`);
    } else if (distancia <= 1000) {
        objetivosValidos++;
        console.log(`Objetivo válido: ${distancia}`);
    } else {
        objetivosEnAlcance++;
        console.log(`Objetivo en alcance: ${distancia}`);
    }
}

console.log(`Total de objetivos válidos: ${objetivosValidos}`);
console.log(`Total de objetivos en alcance: ${objetivosEnAlcance}`);
console.log(`Total de lecturas inválidas: ${lecturasInvalidas}`);