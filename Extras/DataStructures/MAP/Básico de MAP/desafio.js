let array = [
    {nome: "Arroz", preco: 40, categoria: "Grãos"},
    {nome: "Feijão", preco: 20, categoria: "Grãos"},
    {nome: "Queijo", preco: 15, categoria: "Perecíveis"},
    {nome: "Vinho", preco: 100, categoria: "Bebidas" }

]

// Transformar em um MAP nome é a KEY

const map = new Map(
    array.map(item=> [item.nome, {preco: item.preco, categoria: item.categoria}])
)

const baratos = [...map].filter(([_, item])=> item.preco < 50)

console.log(baratos)

/* 
  [
  [ 'Arroz', { preco: 40, categoria: 'Grãos' } ],
  [ 'Feijão', { preco: 20, categoria: 'Grãos' } ],
  [ 'Queijo', { preco: 15, categoria: 'Perecíveis' } ]
] 
*/



baratos.sort((a,b)=> a[1].preco - b[1].preco)

//  a[1] e b[1] são os objetos { preco, categoria }
//  a[0] seria ARROZ

const mapBaratos = new Map(baratos)

