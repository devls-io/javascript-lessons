// Atributos e Métodos privados usando #
// Métodos Get and Set

// Esse exemplo mostra apenas um atributo privado


class Pessoa{
    #nome; // privado

    constructor(nome){
        this.#nome = nome;
    }

    // Acessar
    get Nome(){
        return this.#nome
    }

    // Alterar
    set Nome(nome){
        this.#nome = nome
    }
}

const pessoa1 = new Pessoa("João")

console.log(pessoa1.Nome) // "João"


pessoa1.Nome = "Maria"

console.log(pessoa1.Nome); // Maria

