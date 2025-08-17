/*
Crie um programa que receba um horário (de 0 a 23) e retorne se está de "Dia" ou "Noite".
Considere:

"Dia" entre 6h e 18h.
"Noite" entre 19h e 5h.
 */

let hora = 14

let horario = hora >= 6 && hora <= 18 ? 'É dia!' : 'É noite'

console.log(horario)