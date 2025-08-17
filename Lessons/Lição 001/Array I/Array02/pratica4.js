/*
Pratica 4:  Encadeando Métodos de Array
Objetivo: Use dois métodos de array encadeados (como map() e filter()) em uma única operação.

Crie um array com 6 números.
Utilize map() para multiplicar cada número por 2.
Em seguida, use filter() para manter apenas os números que são maiores que 24.
Exiba o array resultante no console. */


let numeros = [3, 7, 12, 17, 20, 52]

let numerosModificados = numeros.map(num=> num * 2).filter(num=> num > 24)

console.log(numerosModificados)