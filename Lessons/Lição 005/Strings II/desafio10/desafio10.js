/* Desafio 10 - Manipulação de texto com templates

Criar uma função que receba nome, idade e profissão de uma pessoa e retorne uma frase formatada usando template literals. Além disso, podemos fazer algumas verificações de entrada, como garantir que a idade seja um número válido, e a profissão não seja vazia.

*/

function criarIntroducao(nome, idade, profissao){
    if(!nome|| !idade|| !profissao){
        return "Todos os campos são obrigatórios"
    }

    if(isNaN(idade) || idade <= 0){
        return "idade inválida"
    }

    return `Olá, meu nome é ${nome.trim()}, tenho ${idade} anos e sou ${profissao.trim()}.`;
}


// Teste com dados válidos

console.log(criarIntroducao("         Leonardo ", 22, "         Estudante "))

// Dados faltando

console.log(criarIntroducao("", 34, "Desenvolvedor"))

// Inválidos

console.log(criarIntroducao("Luiz", -5, "Gerente"))