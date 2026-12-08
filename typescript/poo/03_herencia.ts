class RobotGuerrero{
    constructor(
        public nombre: string,
        protected energia: number
    ){

    }
    obtenerEnergia(): number{
        return this.energia
    }
    recargar(cantidad: number=2000): void{
        if(!Number.isFinite(cantidad) || cantidad<=0){
            throw new Error("Recarga inválida");
        }
        this.energia+=cantidad;
    }
    consumir(cantidad: number): void{
        if(!Number.isFinite(cantidad) || cantidad<=0){
            throw new Error("Consumo inválido");
        }
        this.energia-=cantidad;
    }
}

class MazingerZ extends RobotGuerrero {
    constructor(energia: number){
        super("Mazinger Z", energia);
    }
}

class AfroditaA extends RobotGuerrero {
    constructor(energia: number){
        super("Afrodita A", energia);
    }
}

const mazinger = new MazingerZ(6000);
mazinger.recargar();
console.log(mazinger.obtenerEnergia());
mazinger.recargar(500);
console.log(mazinger.obtenerEnergia());

const afrodita = new AfroditaA(5000);
afrodita.consumir(1000);
console.log(afrodita.nombre, afrodita.obtenerEnergia());
