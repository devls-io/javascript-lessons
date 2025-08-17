/*Desafio Produtos em promoção
Você tem um array de produtos com nome, preço, e categoria. Crie um programa que:

Aplique um desconto de 10% para produtos da categoria "Eletrônicos".
Exiba o nome, categoria, preço original, preço com desconto (se aplicável).
*/

let produtos = [
    { nome: "Celular", preco: 1200, categoria: "Eletrônicos" },
    { nome: "Geladeira", preco: 3000, categoria: "Eletrodomésticos" },
    { nome: "Carregador", preco: 80, categoria: "Eletrônicos" }
  ];

function aplicarDesconto(produto){
    if(produto.categoria === "Eletrônicos"){
        produto.preco = produto.preco * 0.9
    }

    return produto
}




function exibirProdutos(array){
    array.forEach(produto=> {
        console.log(aplicarDesconto(produto))
    })
}

exibirProdutos(produtos)

