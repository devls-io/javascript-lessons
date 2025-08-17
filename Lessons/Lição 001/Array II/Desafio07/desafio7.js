/* 
Desafio 7: Manipulando Objetos em Arrays
Objetivo: Crie um array de objetos representando produtos (nome, preço e categoria). Use map() para criar um novo array de produtos com um desconto de 10% para cada produto. Em seguida, utilize filter() para retornar apenas os produtos que custam mais que 15 reais após o desconto.
*/

/* dica de percentual 

10% de desconto == preço * 0.9
17% de desconto == preço * 0.83
20% de desconto == preço * 0.8

*/


let produtos = [
    { nome: "Lápis", preço: 5, categoria: "Papelaria" },
    { nome: "Caneta", preço: 3, categoria: "Papelaria" },
    { nome: "Caderno", preço: 20, categoria: "Papelaria" },
    { nome: "Mochila", preço: 50, categoria: "Acessórios" },
    { nome: "Camiseta", preço: 30, categoria: "Vestuário" }
];

/*let produtosDesconto10 = produtos.map(
    produtos => ({
        nome: produtos.nome,
        preço: produtos.preço * 0.9,
        categoria: produtos.categoria
    })
).filter(produto => produto.preço > 15) */

let produtosDesconto10 = produtos.map(produto => ({...produto, preco: produto.preço * 0.9})).filter(produto=> produto.preco > 15)




console.log(produtosDesconto10)

