/*
Crie uma função anônima que aceite três parâmetros:

a (primeiro número),
b (segundo número),
operacao (uma função que define a operação a ser realizada, como soma, subtração, etc.).
A função deve retornar o resultado da operação aplicada aos números a e b.

*/


const calculadora = function(a,b,op){
    return op(a,b)
}

const soma = (a,b)=> a + b

const subtracao = (a,b)=> a - b

const multiplicacao = (a,b)=> a * b

console.log(calculadora(5,4, subtracao))

