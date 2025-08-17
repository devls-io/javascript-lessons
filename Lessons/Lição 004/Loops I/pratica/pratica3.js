/* Pratica 3 (FOR IN)
Enunciado
Imagine que temos um objeto que representa as informações de um produto. Vamos usar o for...in para exibir todas as propriedades (chaves) e seus respectivos valores.

*/

let produto = {
    nome: "Lápis",
    preco: 2,
    categoria: "Material Escolar",
    emEstoque: true
};


for(let chave in produto){
    console.log(`${chave}: ${produto[chave]}`)
}


console.log(`-------------------------`)

let carro = {
    nome: "BMW",
    preco: 320.000,
    Ano: 2025,
    Cor: "Preto"
}

for(let chave in carro){
    console.log(`${chave}: ${carro[chave]}`)
}

