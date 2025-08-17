/* Desafio 05 - Desafio: Alterando Estoque de Produtos
Você tem um estoque de produtos em formato de objeto, onde as chaves são os nomes dos produtos e os valores são as quantidades disponíveis. Você precisa criar uma função que permita adicionar ou remover unidades de um produto dado seu nome (ou chave), com a quantidade a ser adicionada ou removida. O desafio é usar a notação de colchetes para acessar e modificar as propriedades do objeto dinamicamente.
*/


const estoque = {
    "Teclado": 10,
    "Mouse": 15,
    "Monitor": 5,
    "Cadeira": 2
};


function atualizarEstoque(estoque, produto, quantidade){
    if(!estoque[produto]){
        console.log("Produto não encontrado!");
        return estoque;
    }

    // O estoque do produto selecionado recebe a nova quantidade, mas é protegido de ficar abaixo de 0
    estoque[produto] = Math.max(0, estoque[produto] + quantidade)

    return estoque
}

console.log(atualizarEstoque(estoque, "Teclado", 1))

console.log(atualizarEstoque(estoque, "Cadeira", -40))