/*
Desafio 9

Você tem um array de objetos representando produtos de um supermercado. Cada produto tem o nome, a categoria e o preço. O objetivo é criar uma função que percorre o array e retorna um novo array apenas com os produtos que possuem um preço superior a R$ 50, exibindo a chave de cada produto e o valor correspondente.

*/

let produtos = [
    { nome: "Arroz", categoria: "Alimentos", preco: 30 },
    { nome: "Feijão", categoria: "Alimentos", preco: 15 },
    { nome: "Cerveja", categoria: "Bebidas", preco: 80 },
    { nome: "Refrigerante", categoria: "Bebidas", preco: 5 },
    { nome: "Notebook", categoria: "Eletrônicos", preco: 2500 },
    { nome: "Camiseta", categoria: "Vestuário", preco: 70 }
];

function filtrarProdutos(array){
    let produtosFiltrados = []

    for(let i = 0; i < array.length; i++){
        if(array[i].preco > 50){
            let produto = array[i];
            for(let chave in produto){
                if(chave === "preco" || chave == "nome"){
                    console.log(`${chave}: ${produto[chave]}`)
                }
            }
            produtosFiltrados.push(produto)
        }
    }

    return produtosFiltrados
}

console.log(filtrarProdutos(produtos));
