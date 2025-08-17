/* 
BOSS DE ARRAYS: O Inventário Perdido
Objetivo: Você é responsável por organizar o inventário de uma loja mágica. Crie um programa que manipule o seguinte array de objetos:

Instruções:

Ajuste de Preços com Desconto: Use map para aplicar um desconto de 20% nos preços de todos os itens consumíveis.

Filtrando Produtos Disponíveis: Use filter para criar um novo array contendo apenas os produtos com quantidade maior que 3.

Contagem Total de Produtos: Use reduce para calcular o total de itens disponíveis no inventário (somando a quantidade de todos os produtos).

Adicione uma Propriedade Nova: Adicione uma propriedade categoria, onde:

Produtos com preço acima de 200 são "Raros".
Os demais são "Comuns". Utilize o operador ternário e o spread para adicionar essa propriedade.
Exiba os Resultados:

O inventário ajustado com os novos preços e categorias.
A lista filtrada de produtos com quantidade maior que 3.
O total de itens no inventário.

*/

let inventario = [
    { nome: "Poção de Vida", tipo: "Consumível", quantidade: 10, preço: 50 },
    { nome: "Espada Longa", tipo: "Arma", quantidade: 2, preço: 300 },
    { nome: "Escudo de Ferro", tipo: "Armadura", quantidade: 1, preço: 150 },
    { nome: "Varinha Mágica", tipo: "Arma", quantidade: 5, preço: 200 },
    { nome: "Elixir da Mana", tipo: "Consumível", quantidade: 8, preço: 70 }
  ];


  let descontoConsumiveis = inventario.map(
    produto => produto.tipo === "Consumível" ? {
        ...produto, preço: produto.preço * 0.8  
    } : produto
  )


console.table(descontoConsumiveis)


// filtrar produtos

let qntMaiorQue3 = descontoConsumiveis.filter(produto => produto.quantidade > 3)

console.table(qntMaiorQue3)

// Somar total de produtos

let somaInventario = descontoConsumiveis.reduce((acumulador, item)=> acumulador + item.quantidade, 0)

console.log(somaInventario)


// Categoria nova Produtos Raros

let categoriaInventario = descontoConsumiveis.map(
    produto => ({
        ...produto,
        Categoria: produto.preço > 200 ? "Raro" : "Comum"
    })
)

console.table(categoriaInventario)




