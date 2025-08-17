/*
ocê vai criar um programa para gerenciar alunos e suas notas. O programa deve:

Receber uma lista de alunos com nomes e três notas cada.

Calcular a média de cada aluno e determinar se ele foi aprovado, está de recuperação ou foi reprovado:

Média ≥ 7: Aprovado.
Média entre 5 e 6.9: Recuperação.
Média < 5: Reprovado.
Classificar os alunos em três listas diferentes:

Lista de aprovados.
Lista de recuperação.
Lista de reprovados.
Exibir as três listas no final, cada uma com o nome do aluno, sua média e o status.

Usar map para calcular a média de cada aluno e atribuir seu status.
Usar filter para separar os alunos em diferentes categorias.
Usar condicionais (ternário ou if/else) para determinar o status.
*/


let alunos = [
    { nome: "Ana", notas: [8, 7.5, 9] },
    { nome: "João", notas: [6, 5, 4.5] },
    { nome: "Maria", notas: [5.5, 6, 6.5] },
    { nome: "Carlos", notas: [7, 7.5, 6.5] },
    { nome: "Fernanda", notas: [4, 3.5, 5] }
];





let alunosComMedia = alunos.map((aluno)=> ({
    ...aluno, media: (aluno.notas.reduce((soma,nota)=> soma + nota, 0) / aluno.notas.length).toFixed(1)
}) )

console.log(alunosComMedia)

let alunosStatus = alunosComMedia.map((aluno)=> ({
    ...aluno, status: aluno.media >= 7 ? "Aprovado" : aluno.media >= 5 && aluno.media <= 6.9 ? "Recuperação" : "Reprovado"
                    
}))

console.table(alunosStatus)


// Agrupar as listas 

let categorias = {
    aprovados: alunosStatus.filter((aluno) => aluno.status === "Aprovado"),
    recuperacao: alunosStatus.filter((aluno) => aluno.status === "Recuperação"),
    reprovados: alunosStatus.filter((aluno) => aluno.status === "Reprovado")
}

console.table(categorias.aprovados)

console.table(categorias.recuperacao)

console.table(categorias.reprovados)




