/*
Crie uma função chamada calculadoraFlex que possa receber quantos números você quiser e realizar uma operação com eles. A operação será definida por um parâmetro de callback
*/


function calculadoraFlex(op, ...num){
    if (num.length === 0) return 0;
    return num.reduce(op)
}

const sum = (a,b)=> a + b

const mult = (a,b)=> a * b


console.log(calculadoraFlex(sum,1,2,3,4,5,6,7))



console.log(calculadoraFlex(mult,1,2,3,4,5,6,7))




