// Sort

let numeros = [12, 5, 8, 130, 44];


numeros.sort((a,b)=> a - b) // 12 - 5 = 7 (positivo - ordem crescente)

console.log(numeros)

// Com itens em ordem alfabetica

let frutas = [ {nome: "Mamão", Preço: 5.00},
    {nome: "Abacaxi", Preço: 12.00},
    {nome: "Uva", Preço: 8.00},
    {nome: "Limão", Preço: 3.00},
    {nome: "Amora", Preço: 9.00}
    
  ];


  
frutas.sort((a,b)=> a.nome.localeCompare(b.nome))

console.log(frutas)

console.log("---------------------")

frutas.sort((a,b)=> b.nome.localeCompare(a.nome))

console.log(frutas)

console.log("---------------------")

frutas.sort((a,b)=> a.Preço - b.Preço)

console.log(frutas)


