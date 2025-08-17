/*
Desafio 7: Promoção de Produtos
Descrição:
Crie um programa que tenha uma lista de produtos, onde cada produto é representado por um objeto com as propriedades nome, preco, e categoria. Se for quarta-feira, aplique um desconto de 10% nos produtos da categoria "roupa". Caso contrário, apenas mostre a lista de produtos sem alterações.

Objetivo:

Verificar se é quarta-feira (usando a variável).
Se for quarta-feira, aplique um desconto de 10% nos produtos da categoria "roupa".
Exiba a lista atualizada de produtos com os preços alterados, caso haja desconto.

*/

let produtos = [
    { nome: "Camiseta", preco: 50, categoria: "roupa" },
    { nome: "Tênis", preco: 100, categoria: "calçado" },
    { nome: "Jaqueta", preco: 200, categoria: "roupa" },
    { nome: "Boné", preco: 30, categoria: "acessórios" }
];

let diaDaSemana = "quarta-feira"

if(diaDaSemana === "quarta-feira"){


    let produtosComDesconto = produtos.map(produto => {
        if(produto.categoria === "roupa"){
            return {...produto, preco: produto.preco * 0.9}
        }

        return produto // retorna os produtos que não são roupas
    })



    console.log("Produtos com desconto da quarta-feira!")
    console.table(produtosComDesconto)

} else{
    console.log("Hoje não tem promoção! O preço é normal e compra quem quiser")
    console.table(produtos)
}

