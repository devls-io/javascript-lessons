/*

Desafio 5: Média de Idades
Descrição: Crie um programa que receba um array com as idades de um grupo de pessoas e calcule a média de idade. Se a média for maior que 25, exiba "Grupo com idade média alta", caso contrário, "Grupo com idade média baixa".

*/

let idades = [18, 25, 30, 35, 40];


let soma = idades.reduce((acumulador, idade) => acumulador + idade, 0 )

console.log(soma)

let mediaIdade = (soma / idades.length).toFixed(2)

console.log(mediaIdade)

if(mediaIdade > 25){
    console.log("Grupo com idade média alta")
} else{
    console.log("Grupo com idade média baixa")
}

