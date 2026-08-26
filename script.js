// ============================
// MENSAGEM
// ============================

function mostrarMensagem() {

    const mensagem =
        document.getElementById("mensagem");

    if (mensagem.style.display === "none") {

        mensagem.style.display = "block";

    } else {

        mensagem.style.display = "none";

    }

}



// ============================
// CONTADOR
// ============================

const inicio =
    new Date("2025-10-04T00:00:00");


function atualizarContador() {

    const agora =
        new Date();

    const diferenca =
        agora - inicio;

    const dias =
        Math.floor(
            diferenca /
            (1000 * 60 * 60 * 24)
        );

    document.getElementById("contador").innerHTML =
        dias + " dias 💗";

}


atualizarContador();

setInterval(
    atualizarContador,
    1000
);



// ============================
// MODO ESCURO
// ============================

const botaoTema =
    document.getElementById("tema");


botaoTema.addEventListener(
    "click",
    function () {

        document.body.classList.toggle(
            "escuro"
        );

    }
);



// ============================
// CORAÇÕES FLUTUANTES
// ============================

function criarCoracao() {

    const coracao =
        document.createElement("div");


    coracao.innerHTML = "💗";


    coracao.classList.add(
        "coracao-flutuante"
    );


    coracao.style.left =
        Math.random() * 100 + "vw";


    coracao.style.animationDuration =
        (Math.random() * 3 + 3) + "s";


    document.body.appendChild(
        coracao
    );


    setTimeout(
        function () {

            coracao.remove();

        },
        6000
    );

}


setInterval(
    criarCoracao,
    1000
);

function mostrarfotos() {

    const fotos = document.getElementById("fotos");
    const botao = document.getElementById("botao-fotos");

    if (fotos.style.display === "none") {

        fotos.style.display = "block";
        botao.innerHTML = "💕 Esconder momentos";

    } else {

        fotos.style.display = "none";
        botao.innerHTML = "📸 Nossos momentos";

    }
}