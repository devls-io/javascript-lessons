/*
Desafio Especial 3: Array de Strings

Crie um array com 5 palavras.
Utilize map() para transformar cada palavra em maiúscula.
Utilize filter() para manter apenas as palavras que têm mais de 5 caracteres.
Exiba o array resultante no console. 

*/


let alimentos= ["pão", "bolo", "suco", "café", "salgadinho"]

let alimentosM = alimentos.map(
    alimento => alimento[0].toUpperCase() + alimento.substring(1) )

console.log(alimentosM)

let alimentosF = alimentosM.filter(
    palavra => palavra.length > 5
)

console.log(alimentosF)