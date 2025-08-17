/* Desafio 7 - Chaves Dinâmicas

Vamos fazer um exercício prático! Imagine que temos um objeto representando um inventário de produtos e queremos ajustar o preço de todos os produtos com base em um desconto que vamos aplicar. Podemos usar um loop para iterar sobre todas as chaves do objeto e aplicar o desconto dinamicamente. 
Faça uma função para modificar todo o estoque também
faça uma função para modificar apenas um item */


const produtos = {
    "Teclado": { preco: 150, estoque: 30 },
    "Mouse": { preco: 100, estoque: 50 },
    "Monitor": { preco: 500, estoque: 20 },
    "Cadeira": { preco: 1200, estoque: 10 }
  };

function aplicarDesconto(objeto, desconto){

    for(let produto in objeto){
        // Acessando o preço do produto dinamicamente
        let precoOriginal = objeto[produto].preco // objeto["Teclado"].preco

        let precoComDesconto = precoOriginal - (precoOriginal * desconto / 100)


        objeto[produto].preco = precoComDesconto

        return objeto
    }
}


function modificarEstoqueTotal(objeto, novaQuantidade){

    for(let produto in objeto){
        let quantidadeOriginal = objeto[produto].estoque

        let novoEstoque = Math.max(0, quantidadeOriginal + novaQuantidade)

        objeto[produto].estoque = novoEstoque

        
    }
    return objeto
}


function modificarEstoqueProduto(objeto, produto, novaQuantidade){

    // Verificar se o objeto existe no estoque:

    if(objeto[produto]){
        // Acessar o estoque dele
        let quantidadeOriginal = objeto[produto].estoque;

        objeto[produto].estoque = Math.max(0, quantidadeOriginal + novaQuantidade)
    } else{console.log("Produto não encontrado!")}

    return objeto
}





console.log(aplicarDesconto(produtos, 20));

console.log(modificarEstoqueTotal(produtos, -45))


