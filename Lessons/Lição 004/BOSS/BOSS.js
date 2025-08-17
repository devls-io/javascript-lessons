/*BOSS - Catálogo de Produtos 
Implemente uma função que recebe um array de objetos representando produtos e, com base nas opções do usuário, realize as seguintes operações:

Filtrar por categoria: Exiba apenas os produtos de uma determinada categoria.
Filtrar por preço: Exiba produtos com preço menor ou maior que um valor especificado.
Ordenar por preço: Ordene os produtos por preço, tanto de forma crescente quanto decrescente.
Contar produtos: Exiba a quantidade de produtos em estoque.
Alterar preço: Dê ao usuário a opção de aplicar um desconto (em percentual) ou aumento de preço para os produtos de determinada categoria.

*/

let produtos = [
    { nome: "TV", categoria: "Eletrônicos", preco: 1200, quantidade: 10 },
    { nome: "Cadeira", categoria: "Móveis", preco: 250, quantidade: 20 },
    { nome: "Celular", categoria: "Eletrônicos", preco: 1800, quantidade: 5 },
    { nome: "Luminária", categoria: "Decoração", preco: 150, quantidade: 30 },
    { nome: "Notebook", categoria: "Eletrônicos", preco: 3000, quantidade: 3 },
    { nome: "Camiseta", categoria: "Vestuário", preco: 70, quantidade: 50 }
];


// Determinada Categoria

function filtroProdutos(array, tipo){

    let produtosFiltrados = []

    for(let produto of array){
        if(produto.categoria === tipo){
            produtosFiltrados.push(produto)
        }
    }

    return produtosFiltrados
}

console.table(filtroProdutos(produtos, "Móveis")) // filtra apenas por Móveis
console.log("----------------------------------------------------------")




function filtroPorPreco(array, valor, condicao){
    let produtosFiltrados = []

   if(condicao === "menor"){
    produtosFiltrados = array.filter(produtos=> produtos.preco < valor)
   } else if(condicao === "maior"){
    produtosFiltrados = array.filter(produtos=> produtos.preco > valor)
   } else{
    console.log("Erro! A condição para o filtro de preço deve ser 'menor' ou 'maior'.")
   }

   return produtosFiltrados
}

console.table(filtroPorPreco(produtos, 1000, "menor")) // filtra por preço



// Quantidade de Produtos no Estoque

function quantidadeEstoque(array){
    let total = 0

    for(let produto of array){
        total += produto.quantidade
    }

    return total
}


console.log(quantidadeEstoque(produtos))


function quantidadeProdutos(array){
    
    let total = 0

    total = array.length

    return `Em nossa loja, vendemos ${total} produtos diferentes!`
}
console.log(quantidadeProdutos(produtos))


// Aplicar Desconto ou Inflacionar Precos


function alterarPreco(array, valor, condicao){
    let produtosAlterados = []

    if(condicao === "aumento"){
        produtosAlterados = array.map(produto=> ({...produto, preco: produto.preco + (produto.preco * valor) }))
    } else if(condicao === "desconto"){
        produtosAlterados = array.map(produto=> ({...produto, preco: produto.preco - (produto.preco * valor)}) )
    } else{
        console.log("Erro! Algo não foi digitado corretamente, verifique as entradas e tente novamente")
    }
     
    return produtosAlterados
}



function ordernarPorPrecoMenor(array){
    return array.sort((a,b)=> a.preco - b.preco)
}

function ordenarPorPrecoMaior(array){
    return array.sort((a,b)=> b.preco - a.preco)
}

function ordenarPorA(array){
    return array.sort((a,b)=> a.nome.localeCompare(b.nome))
}

function ordenarPorZ(array){
    return array.sort((a,b)=> b.nome.localeCompare(a.nome))
}










