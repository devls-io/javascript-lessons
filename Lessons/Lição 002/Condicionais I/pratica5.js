/*
Exercício 2: Estação do Ano
Crie um programa que receba o número de um mês (de 1 a 12) e retorne a estação do ano correspondente:

1-3: "Verão"
4-6: "Outono"
7-9: "Inverno"
10-12: "Primavera"
Se o número não estiver entre 1 e 12, exiba "Mês inválido".
 */


let mes = 7
// true permite usarmos expressões no switch
switch(true){
    case mes >= 1 && mes <= 3:
        console.log("Verão")
        break;

    case mes >= 4 && mes <= 6:
        console.log("Outono")
        break;
    
    case mes >= 7 && mes <= 9:
        console.log("Inverno")
        break;

    case mes >= 10 && mes <= 12:
        console.log("Primavera")
        break;
    
    default:
        console.log("Mês Invalido!")
}

