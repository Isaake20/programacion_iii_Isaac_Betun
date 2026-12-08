// Autor: Isaac Betun - tema: Lionel Messi
console.log('Iniciando lectura de estadísticas de Messi...');
try {
    const lectura = '{"goles:}';
    const datos = JSON.parse(lectura);
    console.log('Datos leídos correctamente:', datos);
} catch (error) {
    console.error('error al leer los datos', error);
} finally {
    console.log('Finalizando lectura de estadísticas....');
}
console.log('Lectura de estadísticas finalizada.');

function calcularEnergiaRestante(energia: number, desgaste: number, reserva: number): number {
    if (desgaste > energia) {
        throw new Error('El desgaste no puede ser mayor que la energía disponible');
    }
    return energia - desgaste - reserva;
}

try {
    const energiaRestante = calcularEnergiaRestante(100, 130, 30);
    console.log(`energía restante: ${energiaRestante}%`);
} catch (error) {
    console.error('Error al calcular la energía restante:', error);
}
