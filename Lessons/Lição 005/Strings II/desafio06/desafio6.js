/* Desafio 06


Um cenário parecido com o desafio anterior mas vamos trabalhar com strings formatadas

*/

const filmes = [
    { titulo: "O Senhor dos Anéis", diretor: "Peter Jackson", ano: 2001 },
    { titulo: "Interestelar", diretor: "Christopher Nolan", ano: 2014 },
    { titulo: "Matrix", diretor: "Lana Wachowski, Lilly Wachowski", ano: 1999 },
    { titulo: "A Origem", diretor: "Christopher Nolan", ano: 2010 },
    { titulo: "Avatar", diretor: "James Cameron", ano: 2009 }
];

function buscarPorTitulo(array, info){
    const termo = info.trim()
    const regex = new RegExp(termo, "i")

    const encontrados = array.filter(filme=> regex.test(filme.titulo))

    // transformando em um conjunto de strings formatadas
    if(encontrados.length > 0){
        return encontrados.map(filme=> `Titulo: ${filme.titulo}, Diretor: ${filme.diretor}, Ano: ${filme.ano}`).join("\n") // juntar
    } else{
        return `Nenhum filme encontrado com o titulo: ${info}`
    }
}

console.log(buscarPorTitulo(filmes," Matrix   "))


console.log(buscarPorTitulo(filmes, "Titanic"))


function buscarPorDiretor(array, info){
    const nomeDiretor = info.trim()
    const regex = new RegExp(nomeDiretor, "i")

    const encontrados = array.filter(filme=> regex.test(filme.diretor))

    if (encontrados.length > 0) {
        return encontrados
            .map(filme => `Título: ${filme.titulo}, Diretor: ${filme.diretor}, Ano: ${filme.ano}`)
            .join("\n");
    } else {
        return `Nenhum filme encontrado dirigido por: "${info}"`;
    }
    
}

console.log("-----------------------------------------")

console.log(buscarPorDiretor(filmes, "Lana Wachowski"))

