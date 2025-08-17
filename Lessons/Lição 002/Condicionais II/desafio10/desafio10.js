/*
Desafio: Classificação de Produtos por Preço
Descrição: Crie um programa que tenha uma lista de produtos com seus respectivos preços. O programa deve classificar os produtos como "barato", "médio" ou "caro", dependendo do preço.



*/


let produtos = [
    { nome: "Camiseta", preco: 30 },
    { nome: "Notebook", preco: 1500 },
    { nome: "Fone de Ouvido", preco: 100 },
    { nome: "Smartwatch", preco: 500 },
    { nome: "Tênis", preco: 200 }
];



let produtosClassificados = produtos.map(
    produto=> ({...produto, classificação: produto.preco < 100 ? "Barato" : produto.preco >= 100 && produto.preco <= 500 ? "Medio" : "Caro" })
)

console.table(produtosClassificados)

