const energiaRecibida = "8500";
const recargaEnergia: number = 1500;

// Conversión de string a number usando parseInt
const energiaTotal = parseInt(energiaRecibida) + recargaEnergia;
console.log(`Energía total: ${energiaTotal}`); // Energía total: 10000

// Conversión de string a number usando Number()
const energiaTotal1 = Number(energiaRecibida) + recargaEnergia;
console.log(`Energía total (usando Number()): ${energiaTotal1}`); 

// Conversión de string a number usando el operador unario +
const energiaTotal2 = +energiaRecibida + recargaEnergia;
console.log(`Energía total (usando operador +): ${energiaTotal2}`);

// Conversión de número a string 
const energiaTotalString = energiaTotal.toString();
console.log(`Energía total como string: ${energiaTotalString}`);

const energiaTotalString2 = "255.7";
const energiaTotalFloat = parseFloat(energiaTotalString2) + recargaEnergia;
console.log(`Energía total (usando parseFloat()): ${energiaTotalFloat}`);