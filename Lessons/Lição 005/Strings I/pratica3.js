/* Pratica 3 - Busca em Strings
Descrição: Verifique se uma string contém a palavra "JavaScript" e, se ela estiver presente, exiba sua posição inicial. Caso contrário, informe que a palavra não foi encontrada. */

let texto = "Aprender JavaScript é divertido!";

let palavraEncontrada = texto.includes("JavaScript")

let posicaoPalavra = texto.indexOf("JavaScript")

if(palavraEncontrada){
    console.log(`Palavra encontrada na posição: ${posicaoPalavra}`)
} else{
    console.log(`Palavra não encontrada`)
}





