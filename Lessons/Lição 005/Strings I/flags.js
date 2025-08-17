// Vamos ver algumas Flags para o tratamento de dados

//         /g

/* Realiza uma busca global no texto, procura em toda a string e não para na primeira correspondência */


let texto1 = "Leonardo Leonardo "
let resultado1 = texto1.match(/Leonardo/g)

console.log(resultado1)


//                  /i

/* Case-Insensitive */

let texto2 = "Leonardo leonardo"
let resultado2 = texto2.match(/leonardo/i)
console.log(resultado2)

// Exemplo de Uso com Replace e Match

let texto3 = "Leonardo leonardo LeONarDo"
let resultado3 = texto3.replace(/leonardo/gi, "Leo")

console.log(resultado3)

