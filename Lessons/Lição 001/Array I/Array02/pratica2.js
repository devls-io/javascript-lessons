/*
Pratica 2:
Crie um array com 5 números.
Utilize o map() para criar um novo array onde cada número será multiplicado por 3.
Utilize o filter() para criar um novo array que contenha apenas números maiores que 10.
Utilize o reduce() para somar todos os números do array original.
Exiba os três arrays resultantes no console.
*/

let numeros = [1, 4, 5, 7, 8]

let multiplicados = numeros.map(num=> num * 3)

console.log(multiplicados)

let maioresQue10 = multiplicados.filter(num=> num > 10)

console.log(maioresQue10)

let somaNumerosOriginais = numeros.reduce((acumulador, valor)=> acumulador + valor, 0)

console.log(somaNumerosOriginais)



