document.addEventListener('DOMContentLoaded', function () {
    const btnAcesso = document.getElementById('acesso-btn');
    const painelAcesso = document.getElementById('painel-acesso');

    // Exibe ou oculta o painel de acessibilidade
    btnAcesso.addEventListener('click', function () {
        painelAcesso.hidden = !painelAcesso.hidden;
    });
});

// Alterna o modo de alto contraste
function alterarContraste() {
    document.body.classList.toggle('alto-contraste');
}

// Ajusta o tamanho da fonte
function ajustarFonte(acao) {
    const corpo = document.body;
    let tamanhoAtual = parseFloat(window.getComputedStyle(corpo).fontSize);

    if (acao === '+') {
        corpo.style.fontSize = (tamanhoAtual + 1) + 'px';
    } else if (acao === '-') {
        corpo.style.fontSize = (tamanhoAtual - 1) + 'px';
    }
}
