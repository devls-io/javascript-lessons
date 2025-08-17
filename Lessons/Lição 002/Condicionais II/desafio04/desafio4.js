/* Desafio 4: Busca por Produto
 Descrição: Crie um programa que recebe um array de objetos representando produtos, onde cada objeto tem as propriedades nome e preço. O programa deve verificar se o preço de algum produto é superior a 100 e, se sim, exibir uma mensagem indicando que o produto é caro. */




let produtos = [
    { nome: "Camiseta", preco: 50 },
    { nome: "Calça", preco: 120 },
    { nome: "Tênis", preco: 90 },
  ];


produtos.forEach(produto => {
    if(produto.preco > 100){
        console.log(`O produto ${produto.nome} é caro!`)
    } else{
        console.log(`O produto ${produto.nome} esta dentro do orçamento!`)
    }
})




