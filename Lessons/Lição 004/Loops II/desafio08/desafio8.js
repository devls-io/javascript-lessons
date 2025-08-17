/* Desafio 8
Você tem um array de produtos em estoque, onde cada produto possui nome, categoria e preço. A tarefa é:

Criar uma função que percorra o array de produtos.
Verificar se o produto pertence à categoria "Eletrônicos".
Se o preço for maior que 1000, aplicar um desconto de 10% no preço.
A função deve retornar o nome do produto e seu novo preço, se ele tiver sido alterado, ou o preço original caso não tenha alteração.
*/

let produtos = [
    { nome: "TV", categoria: "Eletrônicos", preco: 1200 },
    { nome: "Cadeira", categoria: "Móveis", preco: 250 },
    { nome: "Celular", categoria: "Eletrônicos", preco: 1800 },
    { nome: "Luminária", categoria: "Decoração", preco: 150 },
    { nome: "Notebook", categoria: "Eletrônicos", preco: 3000 },
];


function precoProdutos(array){
    for(let i = 0; i < array.length; i++){
        if(array[i].categoria === "Eletrônicos"){
            array[i].preco = array[i].preco * 0.9
        }
    }

    return array
}

console.log(precoProdutos(produtos))

