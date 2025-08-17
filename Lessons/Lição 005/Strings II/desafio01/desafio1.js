/* Desafio 1 

Enunciado:
Crie uma função que receba um array de palavras e faça as seguintes operações:

Transforme todas as palavras para letras maiúsculas utilizando toUpperCase.
Ordene as palavras em ordem alfabética usando o método sort com localeCompare.
Retorne o array transformado e ordenado.

*/

let palavras = ["laranja", "abacaxi", "uva", "melancia", "banana"];

function transformarPalavras(array){
    let palavrasTransformadas = array.map(palavra=> palavra.toUpperCase()).sort((a,b)=> a.localeCompare(b))

    return palavrasTransformadas
}

console.log(transformarPalavras(palavras))