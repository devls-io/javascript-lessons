/* Crie uma classe Carro com os atributos nome e ano. Adicione um atributo estatico para contar o total de carros criados, um array para adicionalos e um método para exibir esse array */

class Carro{
    nome;
    ano;

    static totalCarros = 0
    static carros = []

    constructor(nome, ano){
        this.nome = nome;
        this.ano = ano;
        Carro.totalCarros++
        Carro.carros.push(this)
    }

    ligar(){
        console.log(`Carro: ${this.nome} está ligado!`)
    }

    static exibirTotalCarros(){
        console.log(`Total de carros criados: ${Carro.totalCarros}`)
    }

    static exibirListaCarros(){
        if(Carro.carros.length > 0){
            console.log(Carro.carros)
        } else{
            console.log("Ainda não há carros adicionados!")
        }
    }
}


console.log("-------------------------------------------")

const carro1 = new Carro("Fusca", 1993)
const carro2 = new Carro("Civic", 2004)
const carro3 = new Carro("Onix", 2011)

// Total de carros

Carro.exibirTotalCarros()

// Listagem

Carro.exibirListaCarros()