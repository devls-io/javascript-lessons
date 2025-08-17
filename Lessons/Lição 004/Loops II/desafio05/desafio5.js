/* Desafio 5

Crie uma função que percorre um array de números e retorna a quantidade de números positivos encontrados. Use o do...while.

*/

let numeros = [5, -3, 8, -2, 10, -1, 7];

function acharPositivos(array){
    let contagem = 0
    let i = 0

    do{
        if(array[i] > 0){
            contagem ++
            
        }
        
        i++
    } while(i < array.length)

    return contagem
}

console.log(acharPositivos(numeros))