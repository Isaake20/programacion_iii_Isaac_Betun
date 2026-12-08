console.log('Iniciando sistema fotonico...');
try {
    const lectura = '{"energia:}';
    const datos = JSON.parse(lectura);
    console.log ('Datos leidos correctamente:', datos);
} catch (error) {
    console.error('error al leer los datos', error);
} finally {
    console.log('Finalizando sistema fotonico....');
}
console.log('Sistema fotonico finalizado.');

function calcularEnergiaRestante(energia:number, consumo:number, reserva:number) :number {
    if (consumo > energia){
        throw new Error('El consumo no puede ser mayor que la energia disponible');
    } 
    return energia - consumo - reserva;
}

try {
    const energiaRestante = calcularEnergiaRestante(7000,13000,1000);
    console.log('energia restante: ${energiaRestante} kwh');
}catch(error) {
    console.error('Error al calcular la energia restante:', error);
}