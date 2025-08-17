/*Desafio 10 - 

Objetivo: Criar um inventário de produtos (como um carrinho de compras) onde você pode alterar a quantidade de um produto com base no nome e modificar outros dados dos produtos.

*/

let inventario = [
    { nome: "Teclado", preco: 100, quantidade: 20 },
    { nome: "Mouse", preco: 50, quantidade: 30 },
    { nome: "Monitor", preco: 800, quantidade: 10 },
    { nome: "Cadeira", preco: 300, quantidade: 5 }
];


function atualizarInventario(inventario, nomeProduto, novaQuantidade){

        let produto = inventario.find(i=> i.nome === nomeProduto)

        if(produto && !isNaN(novaQuantidade)){
            produto.quantidade = Math.max(0,produto.quantidade+ novaQuantidade)
        } else{
            console.log("Produto não encontrado")
        }
}

atualizarInventario(inventario, "Teclado", 10)
console.log(inventario)


// ADicionar um novo produto ao inventário

function adicionarProduto(inventario, nome, preco, quantidade){
    inventario.push({nome, preco, quantidade})

    return inventario;
}

adicionarProduto(inventario, "Fone de Ouvido", 150, 25)

console.log(inventario)