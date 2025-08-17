/*
Desafio: Inflação nos Preços
Você tem um array de produtos com nome e preço. Crie um programa que:

Aumente o preço de cada produto em 15% devido à inflação.
Atualize diretamente os objetos do array com os novos preços.
Exiba as informações no formato:
"Produto: Arroz | Preço Original: R$10,00 | Novo Preço: R$11,50"
*/

let produtos = [
    { nome: "Arroz", preco: 10.00 },
    { nome: "Feijão", preco: 8.50 },
    { nome: "Macarrão", preco: 5.75 },
    { nome: "Óleo", preco: 7.20 }
];

function aplicarInflacao(produto){
  return  produto.preco = (produto.preco * 1.15).toFixed(2)
}

function atualizarPrecos(array){
    array.forEach(produto=> {aplicarInflacao(produto)
        console.log(`Produto: ${produto.nome} | Preço: ${produto.preco}`)
    })
}

atualizarPrecos(produtos)