/* Desafio 7
Você é responsável por calcular o valor total de uma lista de compras, mas apenas para os itens que custam mais de R$ 20. Além disso, você deve exibir quantos itens atenderam a essa condição.

Regras:
Crie uma função chamada calcularTotal.
A função deve receber um array como parâmetro, onde cada elemento é um objeto com as propriedades nome e preco.
Use um loop while para percorrer os itens do array.
Calcule o total apenas para os itens cujo preço seja maior que R$ 20.
Retorne um objeto contendo:
O valor total dos itens.
A quantidade de itens que atenderam à condição.

*/


let listaDeCompras = [
    { nome: "Arroz", preco: 25 },
    { nome: "Feijão", preco: 18 },
    { nome: "Carne", preco: 45 },
    { nome: "Açúcar", preco: 15 },
    { nome: "Óleo", preco: 22 },
];

function calcularTotal(array){
    let totalItens = 0
    let i = 0
    let quantidadeItens = 0

    while(i < array.length){
        if(array[i].preco > 20){
            totalItens += array[i].preco
            quantidadeItens++
        }
        i++
    }

    return {
        total: totalItens,
        quantidade: quantidadeItens
    }
}


console.log(calcularTotal(listaDeCompras))
