/*
Crie uma função chamada verificaIdade que aceita uma idade como parâmetro e retorna uma mensagem indicando a categoria da pessoa (criança, adolescente, adulto ou idoso).

Dentro da função verificaIdade, crie uma outra função chamada categoria que verifica em qual faixa etária a pessoa se encontra.

Regras:

Se a idade for menor que 12, a pessoa é uma "Criança".
Se a idade estiver entre 12 e 17 anos, a pessoa é um "Adolescente".
Se a idade estiver entre 18 e 64 anos, a pessoa é um "Adulto".
Se a idade for 65 ou mais, a pessoa é um "Idoso".
A função verificaIdade deve retornar a categoria usando a função interna categoria.

*/

function categoria(idade){
    return idade < 12 ? "Criança" : idade >= 12 && idade <= 17 ?  "Adolescente" : idade >= 18 && idade <= 64 ? "Adulto" : "Idoso"
}



function verificaIdade(idade){
   return categoria(idade)
}

console.log(verificaIdade(10))