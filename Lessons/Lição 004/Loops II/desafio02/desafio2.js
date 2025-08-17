/*
Desafio 2:
Crie uma função que recebe um array de números e retorna a soma de todos os números pares desse array.

Aqui está o que vamos fazer:

Vamos usar um loop for para iterar sobre os itens do array.
Vamos usar uma condicional para verificar se o número é par.
A função vai retornar o resultado da soma dos números pares.
*/

let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function somaPares(array){
    let soma = 0;

    for(let i = 0; i < array.length; i++){
        if(array[i] % 2 === 0){
            soma += array[i]
        }

       
    }

    return soma // precisa estar fora do loop

}

console.log(somaPares(numeros))

