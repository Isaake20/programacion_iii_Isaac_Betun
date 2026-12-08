type Coordenada = [number, number];
const punto: Coordenada = [10, 20];
console.log("Punto:", punto);

const otraCoordenada: Coordenada = [30, 40];
console.log("Otra coordenada:", otraCoordenada);

// Accediendo a elementos de la tupla
console.log("Primer valor de la tupla:", punto[0]);
console.log("Segundo valor de la tupla:", punto[1]);

// Modificando elementos de la tupla
punto[0] = 15;
punto[1] = 25;
console.log("Tupla modificada:", punto);

//longitud de la tupla
console.log("Longitud de la tupla:", punto.length);

type RGB = [number, number, number];
const color: RGB = [255, 0, 0];
console.log("Color RGB:", color);

// Accediendo a elementos de la tupla
console.log("Rojo:", color[0]);
console.log("Verde:", color[1]);
console.log("Azul:", color[2]);

const a: [string, number] = ["Edad", 30];
console.log("Tupla a:", a);

// Accediendo a elementos de la tupla
console.log("etiqueta:", a[0]);
console.log("valor:", a[1]);

// Modificando elementos de la tupla
a[0] = "Altura";
a[1] = 180;
console.log("Tupla a modificada:", a);

const numeroA: number=10;
const numeroB: number=20;
const divisonResultado: [number, string] = numeroB===0
          ?[0, 'Error: División por cero']
           : [numeroA/numeroB, 'exitoso'];
const [resultado, error] = divisonResultado;
if (error !== 'exitoso') {
    console.log('resultado de la división:', resultado);
}
console.log('resultado de la división:', resultado);