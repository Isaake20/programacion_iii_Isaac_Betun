const potenciaOfensiva: number = 80;
const resistenciaBlindaje: number = 60;
const proximidad: number = 70;

const nivelAmenaza: number = potenciaOfensiva + resistenciaBlindaje + proximidad;

let clasicacion: "Baja" | "Media" | "Alta" | "Crítica";

if (nivelAmenaza < 100) {
    clasicacion = "Baja";
} else if (nivelAmenaza >= 100 && nivelAmenaza < 200) {
    clasicacion = "Media";
} else if (nivelAmenaza >= 200 && nivelAmenaza < 300) {
    clasicacion = "Alta";
} else {
    clasicacion = "Crítica";
}

console.log(`Nivel de amenaza: ${nivelAmenaza}, Clasificación: ${clasicacion}`);

const energia: number = 7000;
const consumoVuelo: number = 3000;
const reservaEnergia: number = 1000;

const estadoVuelo: string = energia - consumoVuelo >= reservaEnergia 
? "Vuelo seguro" 
: "Alerta de energía";
console.log(`Estado del vuelo: ${estadoVuelo}`);

const produccionSensor: number | null = null;

const produccionEmergencia: number = 1500;

const produccionEstimada: number = produccionSensor ?? produccionEmergencia;
console.log(`Producción estimada: ${produccionEstimada}`);