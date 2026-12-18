
// ======================================
// ELEMENTOS HTML
// ======================================

const botaoMagia = document.getElementById("botaoMagia");

const telaMagica = document.getElementById("telaMagica");

const videoNatal = document.getElementById("videoNatal");

const mensagemFinal = document.getElementById("mensagemFinal");

const fecharMagia = document.getElementById("fecharMagia");

const repetirMagia = document.getElementById("repetirMagia");


// ======================================
// ABRIR A EXPERIÊNCIA
// ======================================

async function abrirMagia() {

    telaMagica.hidden = false;

    document.body.style.overflow = "hidden";

    mensagemFinal.classList.remove("aparecer");

    videoNatal.currentTime = 0;

    try {

        await videoNatal.play();

    } catch (erro) {

        console.error("Erro ao reproduzir o vídeo:", erro);

        alert("Não foi possível reproduzir o vídeo. Confira o arquivo magia-natal.mp4.");

    }

}


// ======================================
// QUANDO O VÍDEO TERMINAR
// ======================================

videoNatal.addEventListener("ended", function() {

    mensagemFinal.classList.add("aparecer");

});


// ======================================
// REVIVER A MÁGICA
// ======================================

async function repetirAnimacao() {

    mensagemFinal.classList.remove("aparecer");

    videoNatal.currentTime = 0;

    try {

        await videoNatal.play();

    } catch (erro) {

        console.error("Erro ao repetir o vídeo:", erro);

    }

}


// ======================================
// FECHAR A EXPERIÊNCIA
// ======================================

function fecharAnimacao() {

    videoNatal.pause();

    videoNatal.currentTime = 0;

    mensagemFinal.classList.remove("aparecer");

    telaMagica.hidden = true;

    document.body.style.overflow = "";

}


// ======================================
// EVENTOS DOS BOTÕES
// ======================================

botaoMagia.addEventListener("click", abrirMagia);

repetirMagia.addEventListener("click", repetirAnimacao);

fecharMagia.addEventListener("click", fecharAnimacao);


// ======================================
// FECHAR COM A TECLA ESC
// ======================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && !telaMagica.hidden) {

        fecharAnimacao();

    }

});
