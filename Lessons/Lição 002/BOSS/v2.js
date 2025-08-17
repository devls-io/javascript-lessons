// Apenas outra versão de formatação do mesmo boss anterior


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

let alunosStatus = alunosComMedia.map((aluno)=> ({
    ...aluno, status: aluno.media >= 7 ? "Aprovado" : aluno.media >= 5 && aluno.media <= 6.9 ? "Recuperação" : "Reprovado"
                    
}))

// Formatação para melhor exibição dos dados

console.log("\nLista de Alunos:")

alunosStatus.forEach((aluno, index)=> {
    console.log(`Nº${index +1} - Nome: ${aluno.nome} - Média ${aluno.media} - Status: ${aluno.status}`)
})

console.log("\nAprovados:");
alunosStatus
    .filter(aluno => aluno.status === "Aprovado")
    .forEach(aluno => 
        console.log(`Nº${alunosStatus.indexOf(aluno) + 1} - Nome: ${aluno.nome} - Média: ${aluno.media} - Status: ${aluno.status}`));

console.log("\nRecuperação:");
alunosStatus
    .filter(aluno => aluno.status === "Recuperação")
    .forEach(aluno => 
        console.log(`Nº${alunosStatus.indexOf(aluno) + 1} - Nome: ${aluno.nome} - Média: ${aluno.media} - Status: ${aluno.status}`));

console.log("\nReprovados:");
alunosStatus
    .filter(aluno => aluno.status === "Reprovado")
    .forEach(aluno => 
        console.log(`Nº${alunosStatus.indexOf(aluno) + 1} - Nome: ${aluno.nome} - Média: ${aluno.media} - Status: ${aluno.status}`));


