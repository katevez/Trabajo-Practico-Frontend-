
let libros = [
    {
        nombre: "El misterio de la noche",
        genero: "Policiales",
        venta: 12000,
        alquiler: 800
    },
    {
        nombre: "Asesinato en el tren",
        genero: "Policiales",
        venta: 15000,
        alquiler: 1000
    },
    {
        nombre: "Una familia divertida",
        genero: "Comedias",
        venta: 10000,
        alquiler: 700
    },
    {
        nombre: "Risas de verano",
        genero: "Comedias",
        venta: 11000,
        alquiler: 750
    },
    {
        nombre: "Amor para siempre",
        genero: "Romanticas",
        venta: 13000,
        alquiler: 900
    },
    {
        nombre: "Cartas de amor",
        genero: "Romanticas",
        venta: 9000,
        alquiler: 600
    },
    {
        nombre: "La última batalla",
        genero: "Accion",
        venta: 18000,
        alquiler: 1200
    },
    {
        nombre: "Misión peligrosa",
        genero: "Accion",
        venta: 16000,
        alquiler: 1100
    }
];

let listaLibros = document.getElementById("listaLibros");
let selectorLibro = document.getElementById("libro");
let operacion = document.getElementById("operacion");
let diasContainer = document.getElementById("diasContainer");
let resultado = document.getElementById("resultado");

function mostrarLibros(lista) {
    listaLibros.innerHTML = "";
    selectorLibro.innerHTML = '<option value="">Elegí un libro</option>';

    for (let i = 0; i < lista.length; i++) {

        listaLibros.innerHTML += `
            <div class="libro">
                <h3>${lista[i].nombre}</h3>
                <p>Género: ${lista[i].genero}</p>
                <p>Venta: $${lista[i].venta}</p>
                <p>Alquiler por día: $${lista[i].alquiler}</p>
            </div>
        `;

        selectorLibro.innerHTML += `
            <option value="${libros.indexOf(lista[i])}">
                ${lista[i].nombre}
            </option>
        `;
    }
}

function filtrarLibros(genero) {

    if (genero === "Todos") {
        mostrarLibros(libros);
    } else {
        let filtrados = libros.filter(function(libro) {
            return libro.genero === genero;
        });

        mostrarLibros(filtrados);
    }
}

operacion.addEventListener("change", function() {

    if (operacion.value === "Alquiler") {
        diasContainer.classList.remove("oculto");
    } else {
        diasContainer.classList.add("oculto");
    }

});

document.getElementById("formulario").addEventListener("submit", function(event) {

    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let indice = selectorLibro.value;
    let tipo = operacion.value;
    let dias = Number(document.getElementById("dias").value);

    if (nombre === "" || indice === "" || tipo === "") {
        alert("Completá todos los campos.");
        return;
    }

    let libroElegido = libros[indice];
    let precio = 0;

    if (tipo === "Venta") {
        precio = libroElegido.venta;
    } else {

        if (dias < 1 || !Number.isInteger(dias)) {
            alert("Ingresá una cantidad válida de días.");
            return;
        }

        precio = libroElegido.alquiler * dias;
    }

    resultado.innerHTML = `
        <h3>Resumen de la operación</h3>
        <p>Cliente: ${nombre}</p>
        <p>Libro: ${libroElegido.nombre}</p>
        <p>Operación: ${tipo}</p>
        ${tipo === "Alquiler" ? `<p>Días: ${dias}</p>` : ""}
        <h3>Precio total: $${precio.toLocaleString("es-AR")}</h3>
    `;

});

mostrarLibros(libros);
