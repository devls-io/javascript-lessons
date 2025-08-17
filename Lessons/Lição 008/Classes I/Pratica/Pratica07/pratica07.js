// Aprendendo a usar de forma correta os getters and setters

class Aluno{
    _nome;   // representam variáveis internas
    _idade;
    
    constructor(nome,idade){
        this._nome = nome // aqui deve ser diferente mesmo
        this._idade = idade
    }

    set nome(novoNome){
        this._nome = novoNome
    }

    set idade(novaIdade){
        if(typeof novaIdade === "number" && novaIdade > 0)
        this._idade = novaIdade
    }

    get nome(){
        return this._nome
    }

    get idade(){
        return this._idade
    }
}

const aluno1 = new Aluno("Leonardo", 22)

// Forma correta de acessar usando os getters
console.log(aluno1.nome); 
console.log(aluno1.idade); 

// Modificando os valores usando os setters
aluno1.nome = "Carlos";
aluno1.idade = 25;

console.log(aluno1.nome); // Carlos
console.log(aluno1.idade); // 25

