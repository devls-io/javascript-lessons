/* Pratica 6 - 4. Interpretação de Entrada e Limpeza
Descrição: Receba o nome completo de um usuário e exiba apenas o primeiro nome, em maiúsculas, com todos os espaços extras removidos.


*/

let nomeCompleto = "         Leonardo Sudré      "

let palavras = nomeCompleto.trim().split(" ")

console.log(palavras)

console.log(palavras[0].toUpperCase())

