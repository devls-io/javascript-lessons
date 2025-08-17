// Estudo sobre objetos

let pessoa = {
    nome: "Leonardo",
    idade: 22,
    cidade: "São Paulo"
}

// Acessando as propriedades de um objeto (Notação de ponto)

console.log(pessoa.nome) // Leonardo

// Acessando por notação de colchetes

console.log(pessoa["idade"]) // 22



// Além disso, objetos podem conter métodos, que são funções associadas ao objeto.

let carro = {
    modelo: "Fusca",
    ano: 1972,
    mostrarInfo: function(){
        return `Modelo: ${this.modelo}, Ano: ${this.ano}`
    }

}

console.log(carro.mostrarInfo())


// Métodos nativos
console.log("--------------------------")
let aluna = {
    nome: "Cindy",
    idade: 25
}
console.log(Object.keys(aluna))

console.log(Object.values(aluna))

console.log(Object.entries(aluna))



