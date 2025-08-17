/* Desafio 6 - Gerenciamento de estoque
Você recebeu a tarefa de implementar uma função para gerenciar o estoque de uma loja de eletrônicos. A loja possui um sistema de controle de estoque, onde cada item tem um nome, uma quantidade disponível e um preço.
Sua tarefa será implementar as seguintes funcionalidades:
Adicionar novo item ao estoque:
Receber um objeto contendo o nome, quantidade e preço de um item e adicionar esse item ao estoque.
Atualizar a quantidade de um item existente:
Se o item já existir no estoque, aumentar ou diminuir a quantidade disponível.
Excluir item do estoque:
Receber o nome do item e excluir esse item do estoque.
Exibir itens abaixo de um preço:
Exibir todos os itens que estão abaixo de um determinado preço, indicando o nome e o preço de cada um.
Exibir quantidade total de itens no estoque:
Exibir a quantidade total de todos os itens disponíveis no estoque.
*/

let estoque = [
    { nome: "TV", quantidade: 10, preco: 1500 },
    { nome: "Celular", quantidade: 20, preco: 1000 },
    { nome: "Fone de Ouvido", quantidade: 50, preco: 200 },
    { nome: "Notebook", quantidade: 5, preco: 2500 },
    { nome: "Tablet", quantidade: 15, preco: 800 }
];

// Adicionar Item
function adicionarItem(item){
    estoque.push(item)
}


adicionarItem({nome: "Geladeira", quantidade: 4, preco: 2000})
console.table(estoque)


// Atualizar o item, adicionando ou removendo o valor desejado

function atualizarItem(nome, novaQuantidade){
    let item = estoque.find(i=> i.nome === nome)
    if(item && !isNaN(novaQuantidade)){
        item.quantidade = Math.max(0, item.quantidade + novaQuantidade)
        // Math.max nesse caso força o número a ser 0 caso o restultado fosse negativo
    }
}


atualizarItem("TV", 2)
atualizarItem("Geladeira", 17)
console.table(estoque)

// Remover item

function removerItem(nome){
    let index = estoque.findIndex(i=> i.nome === nome)
    if(index !== -1){
        estoque.splice(index, 1)
    }
}

removerItem("Celular")
console.table(estoque)

// Exibir itens abaixo de um preço: 1500 por exemplo

function exibirItens(array, valor){
    for(let item of array){
        if(item.preco < valor){
            console.log(`Item: ${item.nome}, Quantidade: ${item.quantidade}, Preço: ${item.preco}`)
        }
    }
}

exibirItens(estoque, 2000)

// Exibir a quantidade total de itens no estoque:

function exibirQuantidadeTotal(array){
    let total = 0

    for(let item of array){
        total += item.quantidade
    }

    return total
}

console.log(exibirQuantidadeTotal(estoque))










