/*Você tem um array de jogadores, onde cada jogador tem nome, posição, gols marcados e assistências. Crie um programa que:

Calcule a pontuação total de cada jogador:
Cada gol vale 3 pontos.
Cada assistência vale 1 ponto.
Classifique os jogadores com base na pontuação total:
"Craque": pontuação maior ou igual a 10.
"Bom jogador": pontuação entre 5 e 9.
"Precisa melhorar": pontuação menor que 5.
Exiba as informações no formato:
"Nome: João | Posição: Atacante | Gols: 5 | Assistências: 2 | Pontos: 17 | Classificação: Craque"
 */

let jogadores = [
    { nome: "João", posicao: "Atacante", gols: 5, assistencias: 2 },
    { nome: "Carlos", posicao: "Defensor", gols: 1, assistencias: 1 },
    { nome: "Lucas", posicao: "Meio-campo", gols: 2, assistencias: 3 }
];

function pontuacaoJogador(jogador){
    jogador.pontuacao = jogador.gols * 3 + jogador.assistencias
    return jogador.pontuacao
}

function classificarJogador(array){
    array.forEach(jogador=> {pontuacaoJogador(jogador)
        let classificacao = jogador.pontuacao >= 10 ? "Craque" : jogador.pontuacao>= 5 ? "Bom jogador" : "Precisa melhorar"
        console.log(`Nome: ${jogador.nome} | Posição: ${jogador.posicao} | Gols: ${jogador.gols} | Assistências: ${jogador.assistencias} | Pontos: ${jogador.pontuacao} | Classificação: ${classificacao}`)
    } )
}

classificarJogador(jogadores)

console.table(jogadores)
