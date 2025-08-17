/*
Pratica 3: Trabalhando com Métodos de Array Avançados
Crie um array com 6 números.

Use o splice() para remover 2 elementos a partir do índice 2 (terceiro elemento) e adicione 3 novos números no mesmo ponto.

Use o slice() para pegar uma parte do array resultante após a modificação (por exemplo, os primeiros 4 elementos).

Utilize o reduce() para multiplicar todos os números do array resultante (lembrando de passar o valor inicial correto).

Exiba os resultados no console para cada operação. 

*/
let numeros = [1,2,3,4,5,6]
console.log(numeros)

numeros.splice(2,2, 11, 12, 13)
console.log(numeros)

let parteNumeros = numeros.slice(0,4)
console.log(parteNumeros)

let totalMultiplicado = numeros.reduce((acumulador, valor)=> acumulador * valor, 1)

console.log("--------------")
console.log(totalMultiplicado)



