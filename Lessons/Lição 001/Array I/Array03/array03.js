// Verificar se é array, transformar em array

let arr = [1, 2, 3]

let obj = { nome: "João"}

console.log(Array.isArray(arr)) // true

console.log(Array.isArray(obj)) // false



// Transformar em array

let string = "Hello"
let array = Array.from(string)

console.log(array)


// O método split() é para strings

let frase = "O JavaScript é legal"

let palavras = frase.split(" ") // divide por espaços

console.log(palavras)

let completa = palavras.join(" ")

console.log(completa)

