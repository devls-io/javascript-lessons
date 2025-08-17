const numeros = [1, 2, 3, 4, 5];
const existePar = numeros.some(num => num % 2 === 0);
console.log(existePar); // true (pois 2 e 4 são pares)

const existeMaiorQue10 = numeros.some(num => num > 10);
console.log(existeMaiorQue10); // false (nenhum número é maior que 10)


// método usado para verificar se existe algum item que corresponde a verificação.