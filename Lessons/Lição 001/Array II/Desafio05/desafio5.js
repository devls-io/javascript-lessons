/*
Desafio 5: Atualizando Objetos em Arrays
Objetivo:

Crie um array de 5 objetos representando produtos (cada produto deve ter nome, preço e estoque).
Utilize map() para atualizar o estoque de cada produto. A ideia é que você aumente o estoque de todos os produtos em 10 unidades.
Exiba o array atualizado no console.

*/


let produtos = [
    { nome: "Lápis", preço: 2, estoque: 50 },
    { nome: "Caneta", preço: 3, estoque: 30 },
    { nome: "Caderno", preço: 10, estoque: 20 },
    { nome: "Borracha", preço: 1.5, estoque: 100 },
    { nome: "Mochila", preço: 50, estoque: 10 }
];


/*let produtosAtualizados = produtos.map(
    produto => ({
        nome: produto.nome,
        preço: produto.preço,
        estoque: produto.estoque + 10
    })
) */

    let produtosAtualizados = produtos.map(produto=>  ({...produto, estoque: produto.estoque + 10}))


console.log(produtosAtualizados)

