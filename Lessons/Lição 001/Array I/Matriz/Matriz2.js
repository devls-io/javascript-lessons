// Testando outros métodos na mesma matriz

const matriz = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

// adicionar nova linha a uma matriz:

matriz.push([10, 11, 12])

// Adicionar novo elemento a uma matriz:

matriz[0].unshift(0)
matriz[1].reverse()

console.log(matriz)
console.log("-----------------------------------------------------------")


// Filtrando elementos

const filtroMatrizPares = matriz.map(linha=> linha.filter(num=> num % 2 === 0)).filter(linha => linha.length > 0) // remove linhas vazias




console.log(filtroMatrizPares)




