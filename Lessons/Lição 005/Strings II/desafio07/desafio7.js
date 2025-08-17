/* Desafio 7 - Busca Melhorada


Vamos buscar algumas informações sobre itens em um array que representa uma lista de músicas, o exercicio tem a mesma base do anterior mas faremos ele apenas com uma função.

*/

const bandasDeRock = [
    { banda: "Queen", musica: "Bohemian Rhapsody", ano: 1975 },
    { banda: "Led Zeppelin", musica: "Stairway to Heaven", ano: 1971 },
    { banda: "The Beatles", musica: "Hey Jude", ano: 1968 },
    { banda: "Pink Floyd", musica: "Comfortably Numb", ano: 1979 },
    { banda: "Nirvana", musica: "Smells Like Teen Spirit", ano: 1991 },
    { banda: "AC/DC", musica: "Back in Black", ano: 1980 }
];


function buscar(array, info, chave){
    const termo = info.trim()
    const regex = new RegExp(termo, "i")




    //Se chave for 'banda', o código se torna item.banda.
    //Se chave for 'musica', o código se torna item.musica.
    const encontrados = array.filter(item=> regex.test(item[chave]))

    if (encontrados.length > 0) {
        return encontrados
            .map(item => `Banda: ${item.banda}, Música: ${item.musica}, Ano: ${item.ano}`)
            .join("\n");
    } else {
        return `Nenhuma ${chave === 'banda' ? 'banda' : 'música'} encontrada com: "${info}"\n`;
    }
}

// Buscar pela banda

console.log(buscar(bandasDeRock, "Led", "banda")) // funciona mesmo não digitando o nome completo 


// Buscar pela música
console.log("-----------------------------------------");
console.log(buscar(bandasDeRock, "Smells Like", "musica"));