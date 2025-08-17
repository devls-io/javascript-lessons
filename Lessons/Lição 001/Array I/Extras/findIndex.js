let produtos = [
    { nome: "Camiseta", preço: 99 },
    { nome: "Calça Jeans", preço: 200 },
    { nome: "Tênis", preço: 180 }
  ];


let indiceProdutoMaiorQue150 = produtos.findIndex(produto => produto.preço > 150)

console.log(indiceProdutoMaiorQue150)
  