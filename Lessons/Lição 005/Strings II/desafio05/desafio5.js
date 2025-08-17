/* Desafio 05 

Criar um programa para buscar informações em um array que representa uma lista de livros
Deve ser case insensitive

*/

let livros = [
    { titulo: "O Senhor dos Anéis", autor: "J.R.R. Tolkien", ano: 1954 },
    { titulo: "Dom Quixote", autor: "Miguel de Cervantes", ano: 1605 },
    { titulo: "1984", autor: "George Orwell", ano: 1949 },
    { titulo: "Orgulho e Preconceito", autor: "Jane Austen", ano: 1813 },
    { titulo: "O Pequeno Príncipe", autor: "Antoine de Saint-Exupéry", ano: 1943 },
    { titulo: "Moby Dick", autor: "Herman Melville", ano: 1851 },
];


function buscarPorTitulo(array, info){
    const termo = info.trim()
    const regex = new RegExp(termo, "i")
    

    return array.filter(livro=> regex.test(livro.titulo))



}


console.table(buscarPorTitulo(livros, "Moby Dick"))
console.table(buscarPorTitulo(livros, "   moBy diCK        "))


function buscarPorAutor(array, info){
    const nomeAutor = info.trim()
    const regex = new RegExp(nomeAutor,"i")

    return array.filter(nome=> regex.test(nome.autor))
}

console.table(buscarPorAutor(livros, "Jane Austen"))

