/*
Desafio 9: Alunos com Média Acima da Média
Descrição: Crie um programa que tenha um array de alunos com nome e nota. O programa deve calcular a média das notas e depois exibir os alunos que têm nota acima da média.

*/

let alunos = [
    { nome: "Ana", nota: 8.5 },
    { nome: "João", nota: 6.0 },
    { nome: "Maria", nota: 9.0 },
    { nome: "Carlos", nota: 7.5 },
    { nome: "Fernanda", nota: 5.5 }
];

let mediaAlunos = (alunos.reduce((total, aluno)=> total + aluno.nota, 0)) / alunos.length

let alunosAcimaDaMedia = alunos.filter(aluno=> {
    if(aluno.nota > mediaAlunos){
        return true
    } else{
        return false
    }
})
console.table(alunosAcimaDaMedia)
