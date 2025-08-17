/* Pratica 03
Crie um objeto livro que tenha propriedades titulo, autor, ano e um método exibirInfo() que retorne uma string formatada com essas informações.
*/


let livro = {
    titulo: "JavaScript para Iniciantes",
    autor: "Leonardo",
    ano: 2026,

    exibirInfo: function() {
        return `Título: ${this.titulo}, Autor: ${this.autor}, Ano: ${this.ano}`;
    }

}


console.log(livro.exibirInfo())
