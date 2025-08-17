/*
1. Classe Pessoa
Crie uma classe Pessoa com os atributos nome e idade.
Crie um método apresentar que imprime no console algo como: "Olá, meu nome é [nome] e tenho [idade] anos".

2. Classe Aluno (Herança)
Crie uma classe Aluno que herda de Pessoa e adicione um novo atributo curso.
Adicione um método estudar à classe Aluno, que imprime no console algo como: "Estou estudando [curso]".

3. Instanciando Objetos
Instancie ao menos 3 objetos: um da classe Pessoa e dois da classe Aluno (passando diferentes valores para nome, idade e curso).
Para cada instância, chame os métodos apresentar e estudar (quando for o caso da classe Aluno). 
*/

class Pessoa{
    nome;
    idade;

    constructor(nome,idade){
        this.idade = idade
        this.nome = nome
    }

    Apresentar(){
        console.log(`Olá, meu nome é ${this.nome} e tenho ${this.idade} anos de idade`)
    }
}

class Aluno extends Pessoa{
    curso;

    constructor(nome,idade,curso){
        super(nome,idade)
        this.curso = curso
    }

    mostrarCurso(){
        console.log(`Estou estudando ${this.curso}`)
    }
}

const pessoa1 = new Pessoa("Carlos", 37)
pessoa1.Apresentar()

const aluno1 = new Aluno("Leonardo", 22, "ADS")
aluno1.Apresentar()
aluno1.mostrarCurso()

console.log("------------------------------------")

const aluno2 = new Aluno("Cindy", 31, "Gestão & Negócios")
aluno2.Apresentar()
aluno2.mostrarCurso()


