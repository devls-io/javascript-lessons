// Métodos e Atributos que pertencem à classe, não a uma instância

class Carro{

    nome;

    static totalCarros = 0

    constructor(nome){
        this.nome = nome
        Carro.totalCarros++
    }

    exibirNome(){
        console.log(`Carro: ${this.nome}`)
    }

    static exibirTotalCarros(){
        console.log(`Total de carros criados: ${Carro.totalCarros}`)
    }

}

// Criando carros

const carro1 = new Carro("Fusca");
const carro2 = new Carro("Civic");
const carro3 = new Carro("Onix");

carro1.exibirNome()
carro2.exibirNome()
carro3.exibirNome()

Carro.exibirTotalCarros()
 

