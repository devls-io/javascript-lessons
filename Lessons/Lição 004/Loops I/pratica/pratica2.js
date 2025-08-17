/* Pratica 2 (FOR OF)
Enunciado
Crie um script que percorra um array de produtos e exiba apenas os produtos que custam mais de 10 reais.

*/


let produtos = [
    { nome: "Lápis", preco: 2 },
    { nome: "Caneta", preco: 5 },
    { nome: "Caderno", preco: 15 },
    { nome: "Borracha", preco: 3 },
    { nome: "Mochila", preco: 50 }
];

for(let produto of produtos){
    if(produto.preco > 10){
        console.log(produto)
    }
}
