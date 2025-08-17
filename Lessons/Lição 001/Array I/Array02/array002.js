// forEach() map() filter() reduce() splice() slice()


// forEach() percorre todos os elementos de um array aplicando uma função, não possui retorno

let numeros = [1,2,3,4,5]

numeros.forEach(num=> {
    console.log(num)   // imprime cada elemento do array
})


// map() modifica todos os elementos de um array

let multiplicados = numeros.map(num=> num * 2);

console.log(multiplicados) // [2, 4, 6, 8, 10]

// filter()

let maioresQue3 = numeros.filter(num => num > 3)

console.log(maioresQue3)


// reduce()

let soma = numeros.reduce((acumulador, num)=> acumulador + num, 0)
console.log(soma)



// splice() Altera o conteúdo

// array: [1,2,3,4,5]

numeros.splice(2,1,6,7) // sai o 3 e entra o 6 e 7
// 2 = posiçao / 1 = quantidade a ser removida / 6 e 7 números que entram


// slice() Não Altera

let parte = numeros.slice(1,4) // indice 1 até 4 (exclusivo)
                                // [2,3,4]