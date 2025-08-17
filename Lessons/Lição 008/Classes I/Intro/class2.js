// Atributo = Propriedade da classse
// Metodo = Função dentro de classes

class Pessoa {
    constructor(nome, idade){
        this.nome = nome
        this.idade = idade
    }

    apresentar(){
        console.log(`Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`)
    }

}

const pessoa1 = new Pessoa("Leonardo", 22)
console.log(pessoa1.nome) // Leonardo
console.log(pessoa1.idade)
pessoa1.apresentar()




