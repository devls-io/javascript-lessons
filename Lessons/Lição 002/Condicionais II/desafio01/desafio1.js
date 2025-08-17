/*
Desafio 1: Lista de Compras
Descrição:
Crie um programa que simule uma lista de compras. A lista de compras deve ser armazenada em um array de objetos, onde cada objeto tem duas propriedades: item (nome do item) e preço (valor do item).
O programa deve verificar se a lista contém um item específico e se o preço total da lista é superior a 100. Caso seja, exiba uma mensagem dizendo: "Você tem itens caros na lista!". Caso contrário, mostre a mensagem: "A lista está dentro do orçamento".

*/

// Includes não funciona pois a lista de objetos contém várias propriedades

let listaDeCompras = [
    {item: "Camiseta" , preço: 40},
    {item: "Calça", preço: 80},
    {item: "Tênis", preço: 150} 
]

let itemProcurado = "Tênis"

if(listaDeCompras.some(objeto => objeto.item === itemProcurado)){
    console.log("O item está na lista!")
} else{
    console.log("O item não foi encontrado na lista!")
}


// Somando o valor dos itens

let valorLista = listaDeCompras.reduce((acumulador, item)=> acumulador + item.preço, 0)

if(valorLista > 100){
    console.log("Você tem itens caros na lista!")
} else{
    console.log("A lista está dentro do orçamento!")
}



