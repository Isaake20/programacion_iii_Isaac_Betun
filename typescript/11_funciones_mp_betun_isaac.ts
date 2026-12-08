// Autor: Isaac Betun - tema: Lionel Messi
function calcularGoles(promedio: number, partidos: number): number {
    return promedio * partidos;
}

const promedioGol: number = 0.8;
const partidosTemporada: number = 50;

const golesEstimados: number = calcularGoles(promedioGol, partidosTemporada);
console.log(`Goles estimados en la temporada: ${golesEstimados}`);

function calcularValorMercado(
    valorBase: number, rendimiento: number, edadPenalizacion: number): number {
    return valorBase * rendimiento - edadPenalizacion;
}

const valorBase: number = 100; // millones
const rendimiento: number = 0.9;
const edadPenalizacion: number = 30;

const valorMercado: number = calcularValorMercado(valorBase, rendimiento, edadPenalizacion);
console.log(`Valor de mercado estimado: ${valorMercado} millones`);

function puedeJugar(
    energia: number, desgaste: number, reserva: number, molestia: number, tolerancia: number): boolean {
    const energiaDisponible: number = energia - desgaste;
    return energiaDisponible >= reserva && molestia <= 3 + tolerancia;
}

const convocado: boolean = puedeJugar(100, 60, 30, 2, 1);
console.log(`¿Messi puede jugar? ${convocado ? "Sí" : "No"}`);

function calcularBalance(golesAFavor: number, golesEnContra: number, partidos: number): {
    balancePorPartido: number;
    balanceTotal: number;
    positivo: boolean;
    observacion: string;
} {
    const balancePorPartidoCalculado: number = golesAFavor - golesEnContra;
    const balanceTotal: number = balancePorPartidoCalculado * partidos;
    const positivo: boolean = balanceTotal > 0;
    return {
        balancePorPartido: balancePorPartidoCalculado,
        balanceTotal,
        positivo,
        observacion: positivo ? "El equipo de Messi anota más de lo que recibe" : "El equipo recibe más goles de los que anota"
    };
}

const balance = calcularBalance(3, 1, 7);
console.log(balance);
console.log(`Balance por partido: ${balance.balancePorPartido}`);
console.log(`Balance total: ${balance.balanceTotal}`);
console.log(`¿Balance positivo? ${balance.positivo ? "Sí" : "No"}`);
console.log(`Observación: ${balance.observacion}`);

interface estadoJugador {
    energia: number;
    desgaste: number;
    reserva: number;
    molestia: number;
    tolerancia: number;
}

function evaluarEstadoJugador(estado: estadoJugador): string {
    const { energia, desgaste, reserva, molestia, tolerancia } = estado;
    if (energia - desgaste < reserva) {
        return "Alerta de cansancio";
    } else if (molestia > 3 + tolerancia) {
        return "Alerta de lesión";
    } else {
        return "Listo para jugar";
    }
}

const estadoActual: estadoJugador = {
    energia: 100,
    desgaste: 60,
    reserva: 30,
    molestia: 2,
    tolerancia: 1
};

const mensajeEstado = evaluarEstadoJugador(estadoActual);
console.log(mensajeEstado);
