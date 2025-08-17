/*
Desafio 3: Classificação de Idades
Descrição:
Crie um programa que recebe um array de idades e classifique os indivíduos como "Menor de idade", "Maior de idade" ou "Maior de idade com 30+".

Utilize if/else para classificar cada idade.
Se a idade for menor que 18, classifique como "Menor de idade".
Se for exatamente 18, classifique como "Maior de idade".
Se for maior que 30, classifique como "Maior de idade com 30+". 

*/

let idades = [15, 22, 18, 35, 50];

// precisa das { } para funcionar pois temos várias expressões
idades.forEach((idade) => {
    if (idade < 18) {
      console.log(`${idade}: Menor de Idade!`);
    } else if (idade >= 18 && idade < 30) {
      console.log(`${idade}: Maior de idade`);
    } else if (idade > 30) {
      console.log(`${idade}: Maior de idade com 30+`);
    }
  });

