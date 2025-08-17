/*
Filtro de Produtos

Crie uma função que receba um array de objetos representando produtos (nome, preço, estoque).
A função deve usar condicionais para filtrar produtos com preço abaixo de um valor definido e estoque disponível.
*/

let array = [
    {nome: "televisão", preço: 2500, estoque: 10},
    {nome: "tablet", preço: 1000, estoque: 25},
    {nome: "Geladeira", preço: 2000, estoque: 15},
]

function analiseProdutos(array){
   return array.filter(produto => produto.preço < 1500)
}




console.log(analiseProdutos(array))