/* Pratica 4 - Substituição de Partes da String
Descrição: Substitua todas as ocorrências da palavra "bom" pela palavra "ótimo" em uma frase.
*/

let frase = "Esse dia está muito bom. O trabalho ficou bom também."

let fraseNova = frase.replaceAll("bom", "ótimo")

console.log(fraseNova)