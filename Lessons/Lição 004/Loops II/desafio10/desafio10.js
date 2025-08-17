/* Desafio 10 

Exercício com do...while integrado com arrays, condicionais e funções:
Desafio:
Você tem um array de pessoas com o nome e idade. Seu objetivo é calcular a média de idade das pessoas que possuem mais de 18 anos e retornar o valor total das idades dessas pessoas. Além disso, crie uma função que mostre os nomes dessas pessoas que atenderam ao critério de idade maior que 18.

*/

let pessoas = [
    { nome: "João", idade: 20 },
    { nome: "Maria", idade: 17 },
    { nome: "Carlos", idade: 25 },
    { nome: "Ana", idade: 19 },
    { nome: "Lucas", idade: 16 },
];

function calcularMediaIdade(array){
    let i = 0
    let quantidade = 0
    let somaIdade = 0
    let media = 0

    let nomes = []



    do{
        if(array[i].idade > 18){
          somaIdade += array[i].idade
          quantidade++
          nomes.push(array[i].nome)

          
        }

        i++

    } while(i < array.length)

     media = somaIdade / quantidade

     console.log("Pessoas com mais de 19 anos: ", nomes.join(", "))
     return media.toFixed(2)
}

console.log("Média de idade das pessoas maiores de 18 anos:", calcularMediaIdade(pessoas));


