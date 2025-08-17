/*
Desafio 7: Recuperação de Notas
Descrição:
Crie um programa que tem um array de alunos com suas respectivas notas e a informação se eles entregaram ou não o trabalho final. Os alunos que estão com a nota abaixo de 7 podem ganhar +1 ponto caso tenham entregue o trabalho final.

O programa deve:

Filtrar os alunos com notas abaixo de 7.
Verificar se esses alunos entregaram o trabalho final.
Se entregaram, adicionar +1 ponto na nota.
Exibir os alunos que conseguiram melhorar sua nota.

*/

let alunos = [
    { nome: "Ana", nota: 6.0, entregouTrabalho: true },
    { nome: "João", nota: 4.5, entregouTrabalho: false },
    { nome: "Maria", nota: 8.0, entregouTrabalho: true },
    { nome: "Carlos", nota: 6.5, entregouTrabalho: true },
    { nome: "Fernanda", nota: 6.8, entregouTrabalho: false }
  ];

let listaAlunos = alunos.filter(aluno=> aluno.nota < 7).map(aluno => {
    if(aluno.entregouTrabalho){
        aluno.nota += 1
    }
   return aluno
}).filter(aluno => aluno.nota >= 7)



console.table(alunos)

console.log("Os alunos que conseguiram melhorar a nota são:")

console.table(listaAlunos)

let listaReprovados = alunos.filter(aluno => {
    if(aluno.nota < 7 && !aluno.entregouTrabalho){
        return aluno
    }
})

console.log("Os reprovados que não entregaram o trabalho são:")
console.table(listaReprovados)


