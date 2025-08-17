/*
Exercício 1: Maior de Idade
Descrição:
Crie um programa que receba a idade de uma pessoa e retorne uma mensagem indicando:

Se ela é menor de idade.
Se ela tem exatamente 18 anos.
Se é maior de idade.

*/

let idade = 12

let msg = ""

if(idade < 18){
    msg = "Você é menor de idade"
} else if(idade === 18){
    msg = "Você tem 18 anos"
} else{
    msg = "Você é maior de idade"
}

console.log(msg)

