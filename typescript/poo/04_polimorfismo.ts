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
    atacar(): number{
        this.consumir(500)
        return 1000;
    }
}

class MazingerZ extends RobotGuerrero {
    constructor(energia: number){
        super("Mazinger Z", energia);
    }
    override atacar(): number{
        this.consumir(1500);
        return 3000;
    }
}

class AfroditaA extends RobotGuerrero {
    constructor(energia: number){
        super("Afrodita A", energia);
    }
    override atacar(): number{
        this.consumir(800);
        return 2000;
    }
}

const robots: RobotGuerrero[] = [
    new RobotGuerrero("Robot genérico", 4000),
    new MazingerZ(7000),
    new AfroditaA(5000)
];

for (const robot of robots) {
    const danio = robot.atacar();
    console.log(`${robot.nombre} atacó con ${danio} de daño. Energía restante: ${robot.obtenerEnergia()}`);
}
