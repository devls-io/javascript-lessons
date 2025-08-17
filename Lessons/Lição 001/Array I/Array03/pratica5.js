/*  Pratica 5: Manipulando Arrays

Primeiro você deve verificar se os elementos são arrays

Transforme uma determina string em um array

*/



let listaNumeros = [1, 2, 3, 4, 5, 6]

let pessoa = {nome: "Leonardo", Idade: 22}

console.log(Array.isArray(listaNumeros))

console.log(Array.isArray(pessoa))


let frase = "Aprender JavaScript é incrível"

let arrayDePalavras = frase.split(" ")

console.log(arrayDePalavras)



// Manipulando uma string para se tornar um array e modificando ele

let string = "123456"

let array = Array.from(string).map(num => num *2)

console.log(array)



