// Vamos ver um pouco sobre Matriz

const matriz = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

// Acessando um valor especifico


console.log(matriz[0][1]) // 

matriz[1][2] = 10


// Somando elementos 

const soma = matriz.reduce((acumulador, linha)=> {
    return acumulador + linha.reduce((acc, valor)=> acc + valor)
}, 0)

console.log(`A soma é: ${soma}`)


// multiplicando elementos

const novaMatriz = matriz.map(linha=> linha.map(valor=> valor * 2));

console.log(novaMatriz)