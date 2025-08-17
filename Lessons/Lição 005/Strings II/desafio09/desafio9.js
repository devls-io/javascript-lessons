/* Desafio 9 - Contagem de Ocorrências em Texto

Vamos trabalhar com o exercício Contagem de Ocorrências em um Texto:

Objetivo: Contar quantas vezes uma palavra aparece em um texto. Vamos usar o match() para isso. Se não encontrar nada, ele retorna null. Ele é muito útil para encontrar e contar palavras ou padrões específicos.


*/

function contarOcorrencias(texto, palavra){
    const regex = new RegExp(palavra, 'gi')

    const ocorrencias = texto.match(regex)

    // Se não encontrar nada, retorna 0
    return ocorrencias ? ocorrencias.length  :  0
    
}

const texto = "O JavaScript é uma linguagem incrível. O JavaScript tem muitas possibilidades.";

let palavra = "JavaScript"

console.log(`A palavra "${palavra}" apareceu ${contarOcorrencias(texto, palavra)} vezes.`);

