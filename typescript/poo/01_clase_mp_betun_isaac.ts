// Autor: Isaac Betun - tema: Lionel Messi
class Jugador {
    nombre: string;
    energia: number;
    constructor(nombre: string, energia: number) {
        this.nombre = nombre;
        this.energia = energia;
    }

    rematar(desgaste: number, reserva: number): void {
        if (desgaste > this.energia) {
            throw new Error('El desgaste no puede ser mayor que la energía disponible.');
        }
        this.energia -= desgaste + reserva;
        console.log(`${this.nombre} ha rematado al arco. Energía restante: ${this.energia}%`);
    }
}
const messi = new Jugador('Lionel Messi', 100);
const diMaria = new Jugador('Ángel Di María', 90);
const julian = new Jugador('Julián Álvarez', 95);

console.log('Nombre del jugador:', messi.nombre);
console.log('Energía del jugador:', messi.energia);

messi.rematar(30, 10);
console.log('Compañeros:', diMaria.nombre, '-', julian.nombre);
