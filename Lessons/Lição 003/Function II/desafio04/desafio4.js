/*
Exercício: Análise de Estoque de Produtos
Enunciado:
Você trabalha em um sistema de gerenciamento de estoque de uma loja. O estoque é representado por um array de objetos, onde cada objeto contém o nome do produto, a quantidade disponível no estoque e o preço por unidade.

Sua tarefa é criar uma função que faça o seguinte:

Classificar os produtos com base na quantidade disponível no estoque:

Se a quantidade for menor que 10, o produto está com "Estoque Baixo".
Se a quantidade estiver entre 10 e 50, o produto está com "Estoque Médio".
Se a quantidade for maior que 50, o produto está com "Estoque Alto".
Exibir uma mensagem personalizada para cada produto com a classificação e o valor total em estoque (quantidade * preço).

Requisitos:
Crie uma função para classificar cada produto.
Crie outra função para percorrer o array de produtos e exibir as mensagens com as classificações e os valores totais.
 */

let produtos = [
    { nome: "Cadeira", quantidade: 8, preco: 150 },
    { nome: "Mesa", quantidade: 20, preco: 450 },
    { nome: "Luminária", quantidade: 5, preco: 120 },
    { nome: "Tapete", quantidade: 55, preco: 200 },
    { nome: "Sofá", quantidade: 12, preco: 1200 }
];



function classificarProduto(produto){
    let classificacao = 
                    produto.quantidade < 10 ? "Estoque Baixo" :
                    produto.quantidade <= 50 ? "Estoque médio" : "Estoque alto"

    let valorTotal = produto.quantidade * produto.preco

    return `${produto.nome} tem ${classificacao}. Valor total em estoque: R$${valorTotal}.`;
}

function analisarEstoque(array){
    array.forEach(produto=> {console.log(classificarProduto(produto))})
}

analisarEstoque(produtos); 

