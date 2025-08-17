/*
Exercício 4: Classificação de Cores
Crie um programa que receba o nome de uma cor básica ("vermelho", "azul", "amarelo", "verde", "preto") e retorne uma mensagem dizendo algo sobre a cor escolhida. Caso a cor não esteja na lista, exiba "Cor não reconhecida".

*/


let cor = "amarelo"

switch(cor){
    case "verde":
        console.log(`Você escolheu a cor ${cor}`)
        break;
    case "amarelo":
        console.log(`Você escolheu a cor ${cor}`)
        break;
    case "vermelho":
        console.log(`Você escolheu a cor ${cor}`)
        break;
    case "laranja":
        console.log(`Você escolheu a cor ${cor}`)
        break;
    case "azul":
        console.log(`Você escolheu a cor ${cor}`)
        break;
    default:
        console.log('A cor que você quer não está disponivel')
}



