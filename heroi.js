const heroi = {
    nome: "Merlin",
    idade: 70,
    tipo: "Mago"
};

// 1. Corrigido: 'document' (sem o 'o' no final)
// 2. É melhor buscar o valor dentro da função para pegar o que está escrito no momento do clique
let heroiNome;
let heroiTipo;

function atualizarHeroi() {
    // .trim() remove espaços extras
    // .toLowerCase() transforma tudo em minúsculo para facilitar a comparação
    heroiNome = document.getElementById("nomeHeroi").value.trim();
    heroiTipo = document.getElementById("tipoHeroi").value.trim().toLowerCase();
}

function atacar() {
    atualizarHeroi();
    
    let mensagemAtaque = "";

    // Agora comparamos tudo com letras minúsculas
    if (heroiTipo === "mago") {
        mensagemAtaque = "lançou uma magia";
    } else if (heroiTipo === "guerreiro") {
        mensagemAtaque = "atacou com sua espada";
    } else if (heroiTipo === "monge") {
        mensagemAtaque = "usou artes marciais";
    } else if (heroiTipo === "ninja") {
        mensagemAtaque = "atacou com shurikens";
    } else {
        // Isso aqui é o que está acontecendo agora:
        mensagemAtaque = `fez um ataque desconhecido (Tipo recebido: "${heroiTipo}")`;
    }

    console.log(`O herói ${heroiNome} ${mensagemAtaque}!`);
}