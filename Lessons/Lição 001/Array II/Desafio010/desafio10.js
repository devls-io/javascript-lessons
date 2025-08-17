/*
Desafio Final: Classificando Produtos com Spread e Operador Ternário

Objetivo: Você tem um array de objetos representando produtos. Cada produto possui nome, categoria e preço. Seu desafio é criar um novo array de produtos que inclua uma nova propriedade chamada "faixa de preço". 
Use o operador ternário para definir:
- "Barato" para produtos com preço menor ou igual a 20.
- "Caro" para produtos com preço maior que 20.
*/

let produtos = [
    { nome: "Monitor", categoria: "Eletrônicos", preço: 500 },
    { nome: "Teclado", categoria: "Eletrônicos", preço: 80 },
    { nome: "Lápis", categoria: "Papelaria", preço: 5 },
    { nome: "Caderno", categoria: "Papelaria", preço: 15 },
    { nome: "Sofá", categoria: "Móveis", preço: 1200 },
  ];

let produtosClassificados = produtos.map(produto => ({
    ...produto,
     faixaDePreço: produto.preço <= 20 ? "Barato" : "Caro"
}));

console.table(produtosClassificados)

