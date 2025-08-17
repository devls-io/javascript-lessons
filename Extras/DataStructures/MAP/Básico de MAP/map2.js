/* 🕹️ Exercício com Map
Crie um Map chamado carrinhoDeCompras, onde:

A chave é o nome do produto

O valor é a quantidade comprada

Adicione 3 produtos com suas quantidades.

Atualize a quantidade de 1 dos produtos.

Remova um dos produtos.

Mostre todos os itens no console com for...of.

*/

const carrinhoDeCompras = new Map()

carrinhoDeCompras.set("Arroz", 4)
carrinhoDeCompras.set("Feijão", 6)
carrinhoDeCompras.set("Leite", 2)

// Sobrescreve o valor anterior
carrinhoDeCompras.set("Feijão", 10)

// Remover

if(carrinhoDeCompras.has("Leite")){
    carrinhoDeCompras.delete("Leite")
}

for(let[produto,quantidade] of carrinhoDeCompras){
    console.log(`${produto}: ${quantidade} unidades`)
}




