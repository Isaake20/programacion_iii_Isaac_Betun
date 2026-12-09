const servicios = [
    {
        placa: "PBA-1234",
        marca: "Toyota",
        tipo: "mantenimiento",
        horas: 3,
        repuestos: 80
    },
    {
        placa: "PBC-5678",
        marca: "Chevrolet",
        tipo: "reparacion",
        horas: 5,
        repuestos: 250
    },
    {
        placa: "PBD-9012",
        marca: "Kia",
        tipo: "mantenimiento",
        horas: 2,
        repuestos: 45
    },
    {
        placa: "PBE-3456",
        marca: "Hyundai",
        tipo: "reparacion",
        horas: 8,
        repuestos: 400
    },
    {
        placa: "PBF-7890",
        marca: "Mazda",
        tipo: "diagnostico",
        horas: 2,
        repuestos: 0
    }
];


class ServicioMecanico {
    public placa: string;
    public marca: string;
    public tipo: string;
    public horas: number;
    public repuestos: number;

    constructor(
        placa: string,
        marca: string,
        tipo: string,
        horas: number,
        repuestos: number
    ) {
        this.placa = placa;
        this.marca = marca;
        this.tipo = tipo;
        this.horas = horas;
        this.repuestos = repuestos;
    }

    calcularManoObra(): number {
        let tarifa: number=0;
        switch (this.tipo) {
            case "mantenimiento":
                tarifa = 20;
                break;
            case "reparacion":
                tarifa = 35;
                break;
            case "diagnostico":
                tarifa = 15;
                break;
            default:
                throw new Error("Tipo de servicio inválido");
        }
        return this.horas * tarifa;
    }

    calcularSubtotal(): number {
        return this.calcularManoObra() + this.repuestos;
    }
    calcularDescuento(): number {
        const subtotal = this.calcularSubtotal();
        if (subtotal > 500) {
            return subtotal * 0.15; // 15% de descuento
        } else if (subtotal >= 200) {
            return subtotal * 0.10; // 10% de descuento
        } else {
            return 0;
        }
        
    }
    calcularIva(): number {
        const BaseImponible = this.calcularSubtotal() - this.calcularDescuento();
        return BaseImponible * 0.15; // 15% de IVA
    }

    calculartotal(): number {
        return this.calcularSubtotal() - this.calcularDescuento() + this.calcularIva();
    }
}

const ordenes: ServicioMecanico[] = servicios.map(
    servicio => new ServicioMecanico(
        servicio.placa,
        servicio.marca,
        servicio.tipo,
        servicio.horas,
        servicio.repuestos
    )
)

const facturas = ordenes.map(orden => ({
    placa: orden.placa,
    marca: orden.marca,
    repuestos: orden.repuestos,
    manoObra: orden.calcularManoObra(),
    subtotal: orden.calcularSubtotal(),
    descuento: orden.calcularDescuento(),
    iva: orden.calcularIva(),
    total: orden.calculartotal()
}));


console.table(facturas);

let totalFacturasFor = 0;
for (let contador = 0; contador < facturas.length; contador++) {
    const factura = facturas[contador]!;
    console.log("numero:", contador + 1);
    console.log("placa:", factura.placa);
    console.log("marca:", factura.marca);
    console.log("repuestos:", factura.repuestos);
    console.log("mano de obra:", factura.manoObra);
    console.log("subtotal:", factura.subtotal);
    console.log("descuento:", factura.descuento);
    console.log("iva:", factura.iva);
    console.log("total:", factura.total);
    totalFacturasFor += factura.total;
}

const totalFacturas = facturas.reduce((acumulador, factura) => acumulador + factura.total, 0);
console.log("Total de todas las facturas:", totalFacturas.toFixed(2));
console.log("Total de todas las facturas con for:", totalFacturasFor.toFixed(2));