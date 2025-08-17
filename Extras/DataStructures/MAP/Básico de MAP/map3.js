// Aqui temos um MAP que será transformado em array e pode ser MAP denovo


const produtos = new Map([
  ["Camisa", { preco: 50, categoria: "Roupas" }],
  ["Boné", { preco: 30, categoria: "Acessórios" }],
  ["Calça", { preco: 120, categoria: "Roupas" }],
  ["Tênis", { preco: 200, categoria: "Calçados" }]
]);

function mapParaArray(map){
    return Array.from(map.entries());
}

// pode ser substituido por [...map]

function arrayParaMap(array){
    return new Map(array)
}


// 1. Map => Array

const produtosArray = mapParaArray(produtos);
console.log(produtosArray)

// 2. Filtrar

const produtosBaratos = produtosArray.filter(([_, dados])=> dados.preco < 100)

console.log(produtosBaratos)




