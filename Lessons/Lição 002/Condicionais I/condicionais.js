// Base para entender condicionais


let idade = 18

if(idade < 18){
    console.log("Você é maior de idade")
} else if(idade === 18){
    console.log("Você acabou de atingir a maioridade")
} else{
    console.log("Você é menor de idade")
}

/* ------------------------------------- */

let dia = 3 

switch(dia){
    case 1:
        console.log("Hoje é segunda feira!")
        break;
    case 2:
        console.log("Hoje é terça feira")
        break;
    case 3:
        console.log("Hoje é Quarta feira")
        break
    default:
        console.log("AH sei la mano")
}


/* ------------------------- */
// Operador Ternário   condição ? expressão1 : expressão2

let temperatura = 30;

let mensagem = temperatura > 25 ? "Está quente!" : "Está frio!"

console.log(mensagem)

