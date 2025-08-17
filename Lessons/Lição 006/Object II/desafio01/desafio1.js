// Desafio 1:  Inventário de Itens

/* Crie uma função que recebe um array de objetos representando itens de um inventário. Cada item tem nome, quantidade e categoria.*/

const inventario = [
    { nome: "Espada", quantidade: 2, categoria: "Armas" },
    { nome: "Poção de Vida", quantidade: 5, categoria: "Consumíveis" },
    { nome: "Escudo", quantidade: 1, categoria: "Armas" },
    { nome: "Poção de Mana", quantidade: 3, categoria: "Consumíveis" },
    { nome: "Elmo de Ferro", quantidade: 2, categoria: "Armaduras" }
];


function analisarInventario(array){
    let contagem = array.reduce((acumulador, item)=> {
        acumulador[item.categoria] = (acumulador[item.categoria] || 0) + item.quantidade;
        return acumulador
    }, {} )

  return contagem
}

console.log(analisarInventario(inventario))

