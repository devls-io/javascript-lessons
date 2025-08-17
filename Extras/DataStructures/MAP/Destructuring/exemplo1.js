/*

🧠 O que é Destructuring?
É uma forma mais curta e legível de extrair valores de arrays ou propriedades de objetos.

*/

const frutas = ["maça", "banana", "uva"];

// Sem destructuring

const primeira = frutas[0]
const segunda = frutas[1]

// Com destructuring

const [a, b, c] = frutas

console.log(a)
console.log(b)
console.log(c)

