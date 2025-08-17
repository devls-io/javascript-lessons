/* Desafio 3 - Filtragem de produtos

Imagine que você tem uma lista de produtos em estoque, e precisa realizar algumas operações sobre essa lista. Você vai usar um array de objetos, onde cada objeto representa um produto com um nome e preço.

O exercício será dividir em funções, utilizando loops, condicionais, strings e arrays para realizar as tarefas:

Requisitos:
Filtrar produtos por preço:
Você precisa de uma função que receba um valor mínimo e máximo e retorne os produtos que se encaixam nesse intervalo.
Adicionar um desconto:
Uma função que adicione um desconto de 10% a todos os produtos e exiba os novos preços.
Mostrar produtos em ordem alfabética:
Uma função que organize os produtos em ordem alfabética.
Remover produtos:
Uma função para remover um produto da lista pelo nome.
*/

let produtos = [
    { nome: "Caderno", preco: 20 },
    { nome: "Caneta", preco: 2 },
    { nome: "Borracha", preco: 1.5 },
    { nome: "Mochila", preco: 120 },
    { nome: "Giz", preco: 0.5 },
  ];

function filtrarPorPreco(array, min,max){
    return array.filter(produto=> produto.preco >= min && produto.preco <= max)
}

console.log(filtrarPorPreco(produtos, 2, 120))


function aplicarDesconto10(array){
    for(let produto of array){
        produto.preco = produto.preco * 0.9
    }

    return array
}

console.log(aplicarDesconto10(produtos))


function ordernarProdutos(array){
    return array.sort((a,b)=> a.nome.localeCompare(b.nome))
}

console.table(ordernarProdutos(produtos))


function removerProduto(array, nome){
    let index = array.findIndex(i=> i.nome === nome)
    if(index !== -1){
        array.splice(index, 1)
    }
}

removerProduto(produtos, "Caneta")

console.table(produtos)


function adicionarProduto(nome, preco) {
    // Verifica se o produto já existe
    let produtoExistente = produtos.some(produto => produto.nome === nome);
    
    if (!produtoExistente) {
        produtos.push({ nome, preco });
        console.log(`${nome} adicionado com sucesso!`);
    } else {
        console.log(`${nome} já existe no estoque.`);
    }
}



adicionarProduto("Mochila Infantil", 200)

console.table(produtos)