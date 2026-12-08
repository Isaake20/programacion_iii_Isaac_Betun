// Autor: Isaac Betun - tema: Lionel Messi
class Jugador {
    nombre:string;
    energia:number;
    constructor(nombre:string, energia:number) {
        this.nombre = nombre;
        this.energia = energia;
    }

    rematar(consumo:number, reserva:number) : void{
        if (consumo > this.energia) {
            throw new Error ('El consumo no puede ser mayor que la energia disponible.');
        }
        this.energia -= consumo + reserva;
        console.log (`${this.nombre} ha rematado al arco. Energia restante: ${this.energia}%`);
    }
}
const messi = new Jugador ('Lionel Messi', 100);
const diMaria = new Jugador ('Angel Di Maria', 90);
const julian = new Jugador ('Julian Alvarez', 95);

console.log ('Nombre del jugador:', messi.nombre);
console.log ('Energia del jugador:', messi.energia);

messi.rematar(30,10);

class CrackArgentino{
    nombre: string;
    energia: number;
    temperatura: number;
    constructor(
        nombre: string,
        energia: number= 40,
        temperatura: number =48
    ){
        this.nombre = nombre;
        this.energia = energia;
        this.temperatura = temperatura
    }
    puedeJugar(): void{
        if (this.energia>80 && this.temperatura<50){
            console.log("Preparado para jugar la final")
        }
    }
}
const crack1:CrackArgentino = new CrackArgentino("Lionel Messi", 100, 45);
crack1.puedeJugar();
const crack2:CrackArgentino = new CrackArgentino("Angel Di Maria");
crack2.puedeJugar();
