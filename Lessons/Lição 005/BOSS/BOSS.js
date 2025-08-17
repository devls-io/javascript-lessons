/* B O S S

O objetivo é aplicarmos multiplos filtros de pesquisa em um array que representa uma lista de filmes. Também devemos ser capazes de eliminar os multiplos espaços
*/

const filmes = [
    { titulo: "A Era do Gelo", generos: ["Animação", "Aventura", "Comédia"], classificacao: "Livre" },
    { titulo: "Vingadores", generos: ["Ação", "Ficção científica", "Aventura"], classificacao: "+12" },
    { titulo: "O Rei Leão", generos: ["Animação", "Aventura", "Comédia"], classificacao: "Livre" },
    { titulo: "Se Beber, Não Case", generos: ["Comédia", "Aventura"], classificacao: "+16" },
    { titulo: "Jurassic Park", generos: ["Ação", "Aventura", "Ficção científica"], classificacao: "+12" },
    { titulo: "Homem-Aranha", generos: ["Ação", "Aventura", "Ficção científica"], classificacao: "+12" }
];

function filtrarFilmes(array, filtros) {
    const removerEspacos = (str) => str.replace(/\s+/g, ' ').trim();

    return array.filter(filme => {


        // filme.generos.some(genero => genero.includes(filtros.genero))

        const generoValido = filtros.genero ? filme.generos.some(genero => removerEspacos(genero).toLowerCase().includes(filtros.genero.toLowerCase())) : true;

        
        const classificacaoValida = filtros.classificacao ? filme.classificacao === filtros.classificacao : true;

        return generoValido && classificacaoValida;

    }).map(filme => `Título: ${filme.titulo}, Gêneros: ${filme.generos.join(", ")}, Classificação: ${filme.classificacao}`).join("\n");
}



// Exemplo de filtro: Filmes de comédia com classificação Livre
console.log(filtrarFilmes(filmes, { genero: "comédia", classificacao: "Livre" }));
