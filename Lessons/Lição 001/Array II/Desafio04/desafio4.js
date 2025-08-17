/* Desafio 4: Filtrando Objetos em Arrays


Objetivo: Crie um array de objetos representando estudantes, onde cada estudante tem nome e nota. Utilize filter() para retornar apenas os estudantes com nota maior ou igual a 7. 

*/

let alunos = [
    {nome: "Leonardo" , nota: 8},
    {nome: "Beatriz" , nota: 5},
    {nome: "Helena" , nota: 9},
    {nome: "Carlos" , nota: 2},
    {nome: "Gabriel" , nota: 7}
    
]

let alunosAprovados = alunos.filter(
    aluno=> aluno.nota >= 7
)

console.log(alunosAprovados)

