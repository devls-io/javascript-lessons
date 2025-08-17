/* Desafio 1
Você precisa criar uma função chamada calcularDesconto que, dado um array de produtos com o nome e preço, aplique um desconto de 10% para produtos com preço superior a R$20,00 e exiba o nome e o preço final de cada produto.

A função deve:

Iterar sobre o array.
Verificar se o preço de cada produto é maior que R$20,00.
Se for, aplicar o desconto de 10%.
Exibir o nome do produto e o preço final (com ou sem desconto) no console.
*/

let produtos = [
    { nome: "Camiseta", preco: 25 },
    { nome: "Calça", preco: 50 },
    { nome: "Tênis", preco: 90 },
    { nome: "Meia", preco: 5 },
    { nome: "Jaqueta", preco: 120 }
];

function verificarPreco(array){
    for(let produto of array){
        if(produto.preco > 20){
            produto.preco = produto.preco * 0.9
        }

         console.log(`Produto: ${produto.nome} | Preço: ${produto.preco}`)
    }
}

verificarPreco(produtos)

