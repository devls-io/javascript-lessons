/*
Desafio Especial 2: Array de Objetos
Crie um array de 5 objetos representando produtos (cada produto deve ter nome e preço).
Utilize map() para criar um novo array com o preço dos produtos com 10% de desconto.
Filtre os produtos que custam mais que 20 após o desconto usando filter().
Exiba os produtos restantes no console.


*/

let produtos = [
    { nome: "Lápis", preço: 2 },
    { nome: "Caneta", preço: 3 },
    { nome: "Caderno", preço: 10 },
    { nome: "Borracha", preço: 1.5 },
    { nome: "Mochila", preço: 50 }
  ];


let produtosDesconto10 = produtos.map(produto => ({
    ...produto,
    preço: produto.preço * 0.9
}))






console.table(produtosDesconto10)

let produtosFiltrados = produtosDesconto10.filter(produto => produto.preço > 20)

console.log(produtosFiltrados)

