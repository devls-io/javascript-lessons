/*
Desafio 2: Verificação de Disponibilidade
Descrição:
Crie um programa que recebe um array com os códigos de produtos disponíveis em estoque e verifica se o produto desejado está disponível.

Caso o produto esteja disponível, exiba "Produto disponível".
Caso contrário, exiba "Produto fora de estoque".
 */

// Esse aceita includes

let estoque = [101, 102, 103, 104, 105]


let produtoDesejado = 102

if(estoque.includes(produtoDesejado)){
    console.log("Produto Disponivel!")
} else{
    console.log("Fora de estoque")
}

