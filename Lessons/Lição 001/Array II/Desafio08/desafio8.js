/*
Desafio 8: Reduzindo Objetos em Arrays
Objetivo: Crie um array de objetos representando uma lista de compras (cada objeto tem nome do item e quantidade). Utilize reduce() para calcular o total de itens (somando as quantidades de cada item).

*/





let listaDeCompras = [
    { nome: "Arroz", quantidade: 2 },
    { nome: "Feijão", quantidade: 3 },
    { nome: "Macarrão", quantidade: 4 },
    { nome: "Carne", quantidade: 1 },
    { nome: "Tomate", quantidade: 5 }
];

let totalItens = listaDeCompras.reduce(
    (acumulador, item)=> acumulador + item.quantidade, 0
)

console.log(`No estoque temos ${totalItens} items!`)

