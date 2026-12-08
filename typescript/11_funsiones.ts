function calcularConsumo(potencia: number, tiempo: number): number {
    return potencia * tiempo;
}

const potenciaMotor: number = 150; // Potencia en kW
const tiempoVuelo: number = 2; // Tiempo en horas

const consumoTotal: number = calcularConsumo(potenciaMotor, tiempoVuelo);
console.log(`Consumo total de energía: ${consumoTotal} kWh`);

function calcularPotenciaEfectiva(
    potenciaNominal: number, eficiencia: number, perdidas: number): number {
    return potenciaNominal * eficiencia - perdidas;
}

const potenciaNominal: number = 200; // Potencia nominal en kW
const eficiencia: number = 0.85; // Eficiencia del sistema (85%)
const perdidas: number = 10; // Pérdidas de energía en kW

const potenciaEfectiva: number = calcularPotenciaEfectiva(potenciaNominal, eficiencia, perdidas);
console.log(`Potencia efectiva del sistema: ${potenciaEfectiva} kW`);

function puedeAtacar(
    energia: number, consumo: number, reserva: number, temperatura: number, incrementoTecnico: number): boolean {
    const energiaDisponible: number = energia - consumo;
    return energiaDisponible >= reserva && temperatura <= 100 + incrementoTecnico;
}

const autorizado: boolean = puedeAtacar(7000, 3000, 1000, 90, 5);
console.log(`¿Puede atacar? ${autorizado ? "Sí" : "No"}`);

function calcularBalance(produccion: number, consumo: number, horas: number):{
    balancePorHora: number;
    balanceTotal: number;
    superavit: boolean;
    observacion: string;
} {
    const balancePorHoraCalculado: number = produccion - consumo;
    const balanceTotal: number = balancePorHoraCalculado * horas;
    const superavit: boolean = balanceTotal > consumo;
    return { balancePorHora: balancePorHoraCalculado, 
        balanceTotal, 
        superavit, 
        observacion: superavit ? "Producción excede el consumo" : "Consumo excede la producción"
    };      
}

const balance = calcularBalance(1000, 800, 5);
console.log(balance);
console.log(`Balance por hora: ${balance.balancePorHora}`);
console.log(`Balance total: ${balance.balanceTotal}`);
console.log(`¿Hay superávit? ${balance.superavit ? "Sí" : "No"}`);  
console.log(`Observación: ${balance.observacion}`);

interface estadoVuelo {
    energia: number;
    consumo: number;
    reserva: number;
    temperatura: number;
    incrementoTecnico: number;
}

function evaluarEstadoVuelo(estado: estadoVuelo): string {
    const { energia, consumo, reserva, temperatura, incrementoTecnico } = estado;
    if (energia - consumo < reserva) {
        return "Alerta de energía";
    } else if (temperatura > 100 + incrementoTecnico) {
        return "Alerta de temperatura";
    } else {
        return "Vuelo seguro";
    }
}

const estadoActual: estadoVuelo = {
    energia: 7000,
    consumo: 3000,
    reserva: 1000,
    temperatura: 90,
    incrementoTecnico: 5
};

const mensajeEstado = evaluarEstadoVuelo(estadoActual);
console.log(mensajeEstado);