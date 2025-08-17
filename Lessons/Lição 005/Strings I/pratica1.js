/* Pratica 1: Explorando Strings Básicas 

Realize as seguintes operações com strings: 

1-Transformar tudo em letras maiúsculas.

2-Transformar tudo em letras minúsculas.


3-Cortar uma parte da string usando slice.



4-Inverter uma string.


5-Remover espaços extras no início e no final da string usando trim.
*/

let pratica = "Javascript"



let praticaMaiuscula = pratica.toUpperCase()

console.log(praticaMaiuscula)

console.log(praticaMaiuscula.toLowerCase())


let parteString = pratica.slice(0,4) // Java

console.log(pratica.slice(-6)) // script


let stringInvertida = pratica.split("").reverse().join("")

console.log(stringInvertida)



let nomeUsuario = " LEONARDO                      "

console.log(nomeUsuario.trim())