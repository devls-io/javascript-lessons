/*
Desafio 6: Encontrando um Objeto em um Array
Objetivo: Crie um array de objetos com livros, cada livro com título e autor. Utilize find() para retornar o livro de um autor específico.

*/

let livros = [
    { titulo: "1984", autor: "George Orwell" },
    { titulo: "Revolução dos Bichos", autor: "George Orwell" },
    { titulo: "O Grande Gatsby", autor: "F. Scott Fitzgerald" },
    { titulo: "Dom Quixote", autor: "Miguel de Cervantes" },
    { titulo: "Cem Anos de Solidão", autor: "Gabriel García Márquez" },
    { titulo: "Memórias de Minhas Putas Tristes", autor: "Gabriel García Márquez" }
];


let livroEncontrado = livros.find(livro => livro.autor === "Gabriel García Márquez")

let autorEncontrado = livros.find(livro=> livro.titulo === "1984")

console.log(livroEncontrado)

console.log(autorEncontrado)


