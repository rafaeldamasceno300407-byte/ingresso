function mostrarMensagem(texto, tipo) {
    const mensagem = document.getElementById('mensagem');
    const textoMensagem = document.getElementById('textoMensagem');
    const iconeMensagem = document.getElementById('iconeMensagem');

    mensagem.classList.remove('hidden', 'sucesso', 'erro');

    if (tipo === 'sucesso') {
        mensagem.classList.add('sucesso');
        iconeMensagem.textContent = '✔️';
    } else {
        mensagem.classList.add('erro');
        iconeMensagem.textContent = '❌';
    }

    textoMensagem.textContent = texto;

    setTimeout(() => {
        mensagem.classList.add('hidden');
    }, 3000);
}

function comprar() {
    let tipo = document.getElementById('tipo-ingresso');
    let qtd = parseInt(document.getElementById('qtd').value);

    if (isNaN(qtd) || qtd <= 0) {
        mostrarMensagem('Informe uma quantidade válida', 'erro');
        return;
    }

    if (tipo.value == 'pista') {
        comprarPista(qtd);
    } else if (tipo.value == 'superior') {
        comprarSuperior(qtd);
    } else if (tipo.value == 'inferior') {
        comprarInferior(qtd);
    }
}

function comprarPista(qtd) {
    let qtdPista = parseInt(document.getElementById('qtd-pista').textContent);

    if (qtd > qtdPista) {
        mostrarMensagem('Quantidade indisponível para tipo pista', 'erro');
    } else {
        qtdPista = qtdPista - qtd;
        document.getElementById('qtd-pista').textContent = qtdPista;
        mostrarMensagem('Compra realizada com sucesso!', 'sucesso');
    }
}

function comprarSuperior(qtd) {
    let qtdSuperior = parseInt(document.getElementById('qtd-superior').textContent);

    if (qtd > qtdSuperior) {
        mostrarMensagem('Quantidade indisponível para tipo superior', 'erro');
    } else {
        qtdSuperior = qtdSuperior - qtd;
        document.getElementById('qtd-superior').textContent = qtdSuperior;
        mostrarMensagem('Compra realizada com sucesso!', 'sucesso');
    }
}

function comprarInferior(qtd) {
    let qtdInferior = parseInt(document.getElementById('qtd-inferior').textContent);

    if (qtd > qtdInferior) {
        mostrarMensagem('Quantidade indisponível para tipo inferior', 'erro');
    } else {
        qtdInferior = qtdInferior - qtd;
        document.getElementById('qtd-inferior').textContent = qtdInferior;
        mostrarMensagem('Compra realizada com sucesso!', 'sucesso');
    }
}
