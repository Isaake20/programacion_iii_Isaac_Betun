let lecturaSensor: any = "8500";
lecturaSensor = 8500;
lecturaSensor = true;
lecturaSensor = null;

let lecturaSensor2: any = "8500";
lecturaSensor2 = 8500;
let recargaEnergia: number = 1500;
const energiaTotal = lecturaSensor2 + recargaEnergia;
console.log(`Energía total: ${energiaTotal}`);
lecturaSensor2 = "8500";
const energiaTotal2 = lecturaSensor2 + recargaEnergia;
console.log(`Energía total: ${energiaTotal2}`);


const lecturaSensor3: unknown = "8500";
if (typeof lecturaSensor3 === "string") {
    const energiaTotal3 = parseInt(lecturaSensor3) + recargaEnergia;
    console.log(`Energía total: ${energiaTotal3}`); //Energía total: 10000
} else {
    console.log("La lectura del sensor no es un string válido.");
}

function emergenciaReactor(mensaje: string): never {
    throw new Error(mensaje);
}

const temperatura: number = 1200;
const limiteCritico: number = 1000;
if (temperatura > limiteCritico) {
    emergenciaReactor("¡Alerta! La temperatura del reactor ha superado el límite crítico.");
}

console.log("El sistema de monitoreo del reactor está funcionando correctamente..");