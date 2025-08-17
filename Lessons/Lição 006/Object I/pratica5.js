/* Pratica 05

Crie um objeto que tenha informações sobre um livro. O objeto deve ter as propriedades titulo, autor e ano.

Depois, crie uma função chamada mostrarInfo que receba o nome da chave (por exemplo, 'titulo', 'autor' ou 'ano') e o objeto como parâmetros, e retorne o valor da chave correspondente.
*/

let livro = {
    titulo: "JavaScript para Iniciantes",
    autor: "Leonardo",
    ano: 2026
}

function mostrarInfo(objeto, chave) {
    // Verifica se a chave existe no objeto
    if (chave in objeto) {
        return `O valor da chave "${chave}" é: ${objeto[chave]}`
    } else {
        return `A chave "${chave}" não existe no objeto.`
    }
}

console.log(mostrarInfo(livro, "titulo"))  
console.log(mostrarInfo(livro, "autor"))   
console.log(mostrarInfo(livro, "ano"))     
console.log(mostrarInfo(livro, "editora")) 
