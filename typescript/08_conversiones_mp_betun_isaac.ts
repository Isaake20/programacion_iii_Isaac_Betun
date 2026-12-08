// Autor: Isaac Betun - tema: Lionel Messi
const golesRecibidos = "850";
const golesTemporada: number = 20;

// Conversión de string a number usando parseInt
const golesTotales = parseInt(golesRecibidos) + golesTemporada;
console.log(`Goles totales: ${golesTotales}`); // Goles totales: 870

// Conversión de string a number usando Number()
const golesTotales1 = Number(golesRecibidos) + golesTemporada;
console.log(`Goles totales (usando Number()): ${golesTotales1}`);

// Conversión de string a number usando el operador unario +
const golesTotales2 = +golesRecibidos + golesTemporada;
console.log(`Goles totales (usando operador +): ${golesTotales2}`);

// Conversión de número a string
const golesTotalesString = golesTotales.toString();
console.log(`Goles totales como string: ${golesTotalesString}`);

const promedioString = "0.85";
const promedioFloat = parseFloat(promedioString) + 0.1;
console.log(`Promedio de gol mejorado (usando parseFloat()): ${promedioFloat.toFixed(2)}`);
