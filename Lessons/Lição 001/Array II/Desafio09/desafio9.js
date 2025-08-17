/*
Desafio 9: Contando Produtos no Carrinho
Objetivo:
Você tem um carrinho de compras representado por um array de objetos, onde cada objeto tem o nome do produto e sua categoria. Utilize reduce() para contar quantos produtos há em cada categoria. 
*/


let estoque = [
    { nome: "Monitor", categoria: "Eletrônicos" },
    { nome: "Cadeira", categoria: "Móveis" },
    { nome: "Mesa", categoria: "Móveis" },
    { nome: "Smartphone", categoria: "Eletrônicos" },
    { nome: "Lâmpada", categoria: "Iluminação" },
    { nome: "Sofá", categoria: "Móveis" },
    { nome: "Teclado", categoria: "Eletrônicos" }
];


let contagemEstoque = estoque.reduce((acumulador, produto)=> {
    acumulador[produto.categoria] = (acumulador[produto.categoria] || 0) +1;
    return acumulador
}, {})


console.log(contagemEstoque)




  

  