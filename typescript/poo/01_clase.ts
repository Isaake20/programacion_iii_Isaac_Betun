class Robot {
    nombre:string;
    energia:number;
    constructor(nombre:string, energia:number) {
        this.nombre = nombre;
        this.energia = energia;
    }

    atacar(consumo:number, reserva:number) : void{
        if (consumo > this.energia) {
            throw new Error ('El consumo no puede ser mayor que la energia disponible.');
        }
        this.energia -= consumo + reserva;
        console.log (`${this.nombre} ha atacado. Energia restante: ${this.energia} kwh`);
    }
}
const mazinger = new Robot ('Mazinger Z', 7000);
const afrodita = new Robot ('Afrodita A', 5000);
const greatMazinger = new Robot ('Great Mazinger', 6000);

console.log ('Nombre del robot:', mazinger.nombre);
console.log ('Energia del robot:', mazinger.energia);

mazinger.atacar(3000,1000);


class BestiaMecanica{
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
    puedeAtacar(): void{
        if (this.energia>80 && this.temperatura<50){
            console.log("Preparado para atacar")
        }
    }
}
const bestia1:BestiaMecanica = new BestiaMecanica("K-78", 100, 50);
bestia1.puedeAtacar();
const bestia2:BestiaMecanica = new BestiaMecanica("K-79");
bestia2.puedeAtacar();
