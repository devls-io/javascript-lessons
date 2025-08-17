/*

Desafio Especial 1: Manipulação Completa de Arrays


Crie um array com 10 números aleatórios.
Remova o último elemento
Adicione dois novos números no início 
Crie uma cópia do array com os 5 primeiros elementos usando slice().
Utilize reduce() para encontrar a soma de todos os números restantes no array.
Exiba todas as modificações no console, incluindo o resultado final da soma.



*/


let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

numeros.pop()

console.log(numeros)

numeros.unshift(15, 0)

console.log(numeros)


let copiaNumeros = numeros.slice(0, 5)

console.table(copiaNumeros)

let soma = copiaNumeros.reduce((acumulador, num)=> acumulador + num, 0)

console.log(soma)

