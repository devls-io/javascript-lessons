/* Desafio 4

Você tem uma lista de números e precisa calcular a soma de todos os números até que a soma ultrapasse 50. Quando isso acontecer, a execução do loop deve parar e mostrar a soma total.

*/

let numeros = [5, 10, 8, 12, 3, 7, 4, 8, 9 , 5 ];

function somarAte50(array) {
  let soma = 0;
  let i = 0;

  while (i < array.length && soma + array[i] <= 50) {
    soma += array[i];
    i++;
  }

  return soma;
}

console.log(somarAte50(numeros)); // Deve somar até onde não ultrapassa 50
