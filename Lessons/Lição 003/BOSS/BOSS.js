/*Desafio do Boss - "Cadastro de Filmes"
Você tem um sistema de cadastro de filmes, onde cada filme tem título, gênero, classificação (de 1 a 5 estrelas) e duração em minutos.

Requisitos:
Crie uma função que adicione um novo filme ao array de filmes.
A classificação de cada filme deve ser validada:
Se a classificação for menor que 1 ou maior que 5, deve exibir uma mensagem de erro.
Se o filme for do gênero "Ação" e tiver uma duração superior a 120 minutos, ele deve receber um aumento de 10% no seu tempo de duração.
A função também deve verificar se o filme é do gênero "Comédia" e, se for, deverá adicionar 30 minutos à duração do filme.
Exiba todos os filmes cadastrados no formato:
"Título: [Título do Filme] | Gênero: [Gênero] | Classificação: [Classificação] | Duração: [Duração] minutos"
 */


let filmes = [
    { titulo: "Vingadores", genero: "Ação", classificacao: 4, duracao: 135 },
    { titulo: "Toy Story", genero: "Animação", classificacao: 5, duracao: 100 },
];


function adicionarFilme(filme){
    if(filme.classificacao < 1 || filme.classificacao > 5){
        console.log("Erro: a classificação deve estar entre 1 e 5")
        return // impede a adição do filme
    }

    if(filme.genero === "Ação" && filme.duracao > 120){
        filme.duracao = filme.duracao + (filme.duracao * 0.1)
    }

    if(filme.genero === "Comédia"){
        filme.duracao = filme.duracao + 30
    }

    filmes.push(filme)
}

function exibirFilmes(filmes){
    filmes.forEach(filme => {
        console.log(`Título: ${filme.titulo} | Gênero: ${filme.genero} | Classificação: ${filme.classificacao} | Duração: ${filme.duracao} minutos`);
    })
}

adicionarFilme({ titulo: "Matrix", genero: "Ação", classificacao: 3, duracao: 150 });

adicionarFilme({ titulo: "Legalmente Loira", genero: "Comédia", classificacao: 4, duracao: 90 });

exibirFilmes(filmes);


function removerFilme(titulo){
    let index = filmes.findIndex(i=> i.titulo === titulo)
    if(index !== -1)
        filmes.splice(index, 1)
}

removerFilme('Vingadores')
console.log("---------------------------")

exibirFilmes(filmes);