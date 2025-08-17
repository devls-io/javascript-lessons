/*
Exercício: Relatório de Notas dos Alunos
Você é responsável por criar um sistema que analisa as notas de vários alunos em uma escola. As informações sobre os alunos estão organizadas em um array de objetos, onde cada objeto contém o nome do aluno, uma lista de notas e a turma a que ele pertence.

Tarefa:
Crie uma função para calcular a média das notas de cada aluno.
Crie outra função para classificar os alunos com base na média:
"Aprovado" se a média for maior ou igual a 7.
"Recuperação" se a média estiver entre 5 e 7 (exclusivo).
"Reprovado" se a média for menor que 5.
Exiba uma mensagem personalizada para cada aluno com:
Nome, turma, média das notas e classificação.
 */


let alunos = [
    { nome: "Maria", notas: [8, 7, 9], turma: "A" },
    { nome: "João", notas: [5, 6, 4], turma: "B" },
    { nome: "Ana", notas: [6, 7, 5], turma: "A" },
    { nome: "Carlos", notas: [3, 2, 4], turma: "C" },
    { nome: "Luciana", notas: [10, 9, 8], turma: "B" }
];

function calcularMedia(notas){
    let soma = notas.reduce((total, nota)=> total + nota, 0)
    return soma / notas.length
}

function classificarAluno(media){
    if(media >= 8) return "Aprovado";
    else if(media >= 5) return "Recuperação"
    else return "Reprovado"
}

function gerarRelatorio(array){
    array.forEach(aluno=> {
        let media = calcularMedia(aluno.notas)
        let classificacao = classificarAluno(media)
        console.log(`Aluno: ${aluno.nome}, Turma: ${aluno.turma}, Média: ${media.toFixed(2)}, Situação: ${classificacao}`)
    })
}

gerarRelatorio(alunos);