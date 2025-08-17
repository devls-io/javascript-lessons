// Palavra Extens para indicar herança
// super() chama o construtor do pai

class Animal{
    constructor(nome){
        this.nome = nome
    }

    falar(){
        console.log(`${this.nome} faz um som,`)
    }
}

class Cachorro extends Animal{
    constructor(nome, raca){
        super(nome); // constructor da classe Animal
        this.raca = raca
    }

   
}

const cachorro = new Cachorro("Rex", "Labrador");

cachorro.falar();

