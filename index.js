let formulario = document.querySelector('.formulario')
let mascara = document.querySelector('.mascara-form')
let faleConosco = document.querySelector('.fale-conosco-audio')
let enviarAudio = document.querySelector('.enviar-form')

function cliqueiBotao() {
    formulario.style.visibility = 'visible'
    mascara.style.visibility = 'visible'
    formulario.style.animation = 'none'
    formulario.style.animation = 'moverDireita ease 2s'
    faleConosco.play()
}

formulario.addEventListener('submit', function (event) {
    event.preventDefault();
    enviarAudio.play();

    setTimeout(() => {
        formulario.submit();
    }, 400);
});

function sumirFormulario() {
    formulario.style.animation = 'volta ease 2s';
    enviarAudio.play();

    setTimeout(() => {
        formulario.style.visibility = 'hidden';
        mascara.style.visibility = 'hidden';
    }, 2000);
}

