class Robot {
    public nombre: string;
    private energia: number;
    private piloto?: string;

    constructor(nombre: string, energia: number) {
        this.nombre = nombre;
        this.energia = energia;
    }

    atacar(consumo: number, reserva: number): void {
        if (consumo > this.energia) {
            throw new Error('El consumo no puede ser mayor que la energia disponible.');
        }
        this.energia -= consumo + reserva;
        console.log(`${this.nombre} ha atacado. Energía restante: ${this.energia} kWh`);
    }

    asignarPiloto(piloto: string): void {
        this.piloto = piloto;
    }

    obtenerPiloto(): string {
        return this.piloto ?? "Sin piloto asignado";
    }
}

const mazinger = new Robot('Mazinger Z', 7000);
const afrodita = new Robot('Afrodita A', 5000);

mazinger.atacar(3000, 1000);
mazinger.asignarPiloto("Koji");
console.log(mazinger.obtenerPiloto());
console.log(afrodita.obtenerPiloto());
