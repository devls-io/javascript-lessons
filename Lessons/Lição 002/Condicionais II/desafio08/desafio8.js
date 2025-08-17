/*
Desafio 8: Filtro de Produtos com Desconto
Descrição: Crie um programa que tenha uma lista de produtos com suas respectivas categorias e preços. Se o produto for da categoria "eletrônicos", aplique um desconto de 15%. Exiba os produtos que tiveram o desconto aplicado.

Objetivo:

filtrar os produtos da categoria "eletrônicos".
Usar map para aplicar o desconto.
Exibir a lista com os produtos atualizados.

*/

let produtos = [
    { nome: "Smartphone", categoria: "eletrônicos", preco: 1500 },
    { nome: "Camiseta", categoria: "roupa", preco: 50 },
    { nome: "Notebook", categoria: "eletrônicos", preco: 3000 },
    { nome: "Fone de Ouvido", categoria: "eletrônicos", preco: 200 },
    { nome: "Tênis", categoria: "calçado", preco: 120 },
    { nome: "Smartwatch", categoria: "eletrônicos", preco: 800 }
];

let produtosAtualizados = produtos.map(produto => {
    if(produto.categoria === "eletrônicos"){
        return {...produto, preco: produto.preco * 0.85}
    }

    return produto
})


console.table(produtosAtualizados)

