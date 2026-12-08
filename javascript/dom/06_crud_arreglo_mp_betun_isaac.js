// CRUD con arreglos - version Messi
// Autor: Isaac Betun
let titulos = [
    {
        id: 1,
        nombre: "FC Barcelona",
        competicion: "Champions League",
        estado: "Campeon"
    },
    {
        id: 2,
        nombre: "Argentina",
        competicion: "Copa del Mundo",
        estado: "Campeon"
    },
    {
        id: 3,
        nombre: "Argentina",
        competicion: "Copa America",
        estado: "Campeon"
    },
];

const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const competicion = document.getElementById("competicion");
const estado = document.getElementById("estado");
const guardar = document.getElementById("guardar");
const cancelar = document.getElementById("cancelar");

const cantidad = document.getElementById("cantidad");
const contenedor = document.getElementById("contenedor");

function mostrarTitulos() {
    contenedor.replaceChildren();
    if (cantidad) {
        cantidad.textContent = titulos.length;
    }

    titulos.forEach(function (titulo) {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta");

        const encabezado = document.createElement("h3");
        encabezado.textContent = titulo.nombre;

        const parrafoCompeticion = document.createElement("p");
        parrafoCompeticion.textContent = "Competicion: " + titulo.competicion;

        const parrafoEstado = document.createElement("p");
        parrafoEstado.textContent = "Estado: " + titulo.estado;

        const acciones = document.createElement("div");
        acciones.classList.add("acciones");

        const botonEditar = document.createElement("button");
        botonEditar.type = "button";
        botonEditar.textContent = "Editar";
        botonEditar.classList.add("editar");
        botonEditar.addEventListener("click", function () {
            editarTitulo(titulo.id);
        });

        const botonEliminar = document.createElement("button");
        botonEliminar.type = "button";
        botonEliminar.textContent = "Eliminar";
        botonEliminar.classList.add("eliminar");
        botonEliminar.addEventListener("click", function () {
            const confirmarEliminar = confirm(`¿Eliminar el titulo de ${titulo.nombre}?`);
            if (!confirmarEliminar) return;

            titulos = titulos.filter(function (p) {
                return p.id !== titulo.id;
            });
            if (idEditando === titulo.id) {
                limpiarFormulario();
            }
            mostrarTitulos();
        });

        acciones.append(botonEditar, botonEliminar);
        tarjeta.append(encabezado, parrafoCompeticion, parrafoEstado, acciones);
        contenedor.appendChild(tarjeta);
    });
}

let idEditando = null;

function editarTitulo(id) {
    const titulo = titulos.find(function (p) {
        return p.id === id;
    });
    if (!titulo) return;

    nombre.value = titulo.nombre;
    competicion.value = titulo.competicion;
    estado.value = titulo.estado;
    idEditando = id;
    guardar.textContent = "Editar";
    cancelar.hidden = false;
    nombre.focus();
}

mostrarTitulos();

let siguienteId = 4;

formulario.addEventListener("submit", function (event) {
    event.preventDefault();
    const nombreTitulo = nombre.value.trim();
    const competicionTitulo = competicion.value;
    const estadoTitulo = estado.value;

    if (nombreTitulo === "") return;

    if (idEditando === null) {
        const nuevoTitulo = {
            id: siguienteId,
            nombre: nombreTitulo,
            competicion: competicionTitulo,
            estado: estadoTitulo,
        };
        siguienteId++;
        titulos.push(nuevoTitulo);
    } else {
        const titulo = titulos.find(function (p) {
            return p.id === idEditando;
        });
        if (titulo) {
            titulo.nombre = nombreTitulo;
            titulo.competicion = competicionTitulo;
            titulo.estado = estadoTitulo;
        }
        idEditando = null;
        guardar.textContent = "Agregar";
    }

    formulario.reset();
    mostrarTitulos();
});

function limpiarFormulario() {
    formulario.reset();
    idEditando = null;
    guardar.textContent = "Agregar";
    cancelar.hidden = true;
}

cancelar.addEventListener("click", function () {
    limpiarFormulario();
});
