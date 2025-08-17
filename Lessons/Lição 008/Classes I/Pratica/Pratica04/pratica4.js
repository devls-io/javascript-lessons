class Animal{
    nome;
   

    constructor(nome){
        this.nome = nome
        
    }

    fazerSom(){
        console.log(`O animal ${this.nome} faz um som`)
    }
}


class Cachorro extends Animal{

    constructor(nome){
        super(nome)

    }

    fazerSom(){
        console.log(`O cachorro ${this.nome} late`)
    }
}

const cachorro = new Cachorro("Alfredo")

cachorro.fazerSom()