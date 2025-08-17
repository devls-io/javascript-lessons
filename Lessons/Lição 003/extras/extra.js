/*
Exercício: Gerenciamento de Estoque
Você tem um sistema de controle de estoque, onde cada item tem um nome, quantidade e preço. A partir de uma lista de itens, você precisa criar uma função para realizar as seguintes tarefas:

Adicionar um novo item ao estoque.
Alterar a quantidade de um item no estoque.
Remover um item do estoque.
Calcular o valor total do estoque, somando o valor de todos os itens (preço * quantidade).
Verificar se o estoque de algum item está baixo (quantidade inferior a 5).
Desafio:
Criar funções para adicionar, alterar, remover e calcular o total do estoque.
Usar condições para verificar se o item está com a quantidade baixa.
Usar uma função para calcular o total do estoque.
Aqui vai o código com as funções que você precisará implementar:
 */

let estoque = [
    { nome: "Arroz", quantidade: 10, preco: 5.00 },
    { nome: "Feijão", quantidade: 20, preco: 4.00 },
    { nome: "Macarrão", quantidade: 15, preco: 3.00 }
];


function adicionarItem(item){
    estoque.push(item)
}

function verItem(nome){
    let item = estoque.find(i=> i.nome === nome)
    if(item){
        console.log(item)
    } else{
        console.log(`O item ${nome} não foi encontrado na lista`)
    }
   
}

function atualizarItem(nome, novaQuantidade){
    let item = estoque.find(i => i.nome === nome)
    if(item){
        item.quantidade = novaQuantidade
    }
}

function removerItem(nome){
    let index = estoque.findIndex(i=> i.nome === nome)
    if(index !== -1){
        estoque.splice(index, 1)
    }
}

function calcularTotalEstoque(){
    let total = 0
    estoque.forEach(item=> {total += item.quantidade * item.preco})
    return total
}

function verificarEstoqueBaixo(){
    let itensBaixoEstoque = estoque.filter(item=> item.quantidade < 10)

    if(itensBaixoEstoque.length > 0){
        return itensBaixoEstoque
    } else{
        return "Não há itens com estoque baixo"
    }
}

let baixoEstoque = verificarEstoqueBaixo();

console.log("Itens com estoque baixo:", baixoEstoque);

console.log("--------------------------------------")

console.table(estoque)

console.log("--------------------------------------")

verItem("Macarrão")

console.log("--------------------------------------")

atualizarItem("Macarrão", 200)
console.table(estoque)
console.log("--------------------------------------")



