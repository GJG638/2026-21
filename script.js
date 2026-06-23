const clasificacion = {
    ignorar: "negativo",
    excluir: "negativo",
    insultar: "negativo",
    agredir: "negativo",
    ayudar: "positivo",
    defender: "positivo",
    incluir: "positivo",
    acompañar: "positivo"
};

const palabras = [
    "ignorar",
    "excluir",
    "insultar",
    "agredir",
    "ayudar",
    "defender",
    "incluir",
    "acompañar"
];

let cartas = [...palabras, ...palabras];
let seleccionadas = [];
let bloqueo = false;
let palabraActual = "";
let puntaje = 0;

const board = document.getElementById("game-board");

function mezclar(array) {
    return array.sort(() => Math.random() - 0.5);
}

function crearTablero() {
    cartas = mezclar(cartas);

    cartas.forEach((palabra, index) => {
        const carta = document.createElement("div");

        carta.classList.add("card");
        carta.dataset.valor = palabra;
        carta.dataset.index = index;
        carta.innerText = "?";

        carta.addEventListener("click", voltearCarta);

        board.appendChild(carta);
    });
}

function voltearCarta(e) {
    if (bloqueo) return;

    const carta = e.target;

    if (
        carta.classList.contains("revealed") ||
        carta.classList.contains("matched")
    ) {
        return;
    }

    carta.innerText = carta.dataset.valor;
    carta.classList.add("revealed");

    seleccionadas.push(carta);

    if (seleccionadas.length === 2) {
        verificarPar();
    }
}

function verificarPar() {
    bloqueo = true;

    const [c1, c2] = seleccionadas;

    if (c1.dataset.valor === c2.dataset.valor) {
        palabraActual = c1.dataset.valor;

        document.getElementById("question-text").innerText =
            `¿"${palabraActual}" es positivo o negativo?`;

        document
            .getElementById("question-box")
            .classList.remove("hidden");

    } else {
        setTimeout(() => {
            c1.innerText = "?";
            c2.innerText = "?";

            c1.classList.remove("revealed");
            c2.classList.remove("revealed");

            seleccionadas = [];
            bloqueo = false;
        }, 1000);
    }
}

function responder(tipo) {
    const correcta = clasificacion[palabraActual];

    if (tipo === correcta) {
        puntaje++;

        seleccionadas.forEach(c =>
            c.classList.add("matched")
        );

    } else {
        seleccionadas.forEach(c => {
            c.innerText = "?";
            c.classList.remove("revealed");
        });
    }

    document.getElementById("score").innerText =
        `Puntaje: ${puntaje}`;

    seleccionadas = [];
    bloqueo = false;

    document
        .getElementById("question-box")
        .classList.add("hidden");
}

crearTablero( )