/*Desafio 3

Crie uma função que percorra todas as propriedades desse objeto e exiba uma mensagem dizendo se o funcionário está em um cargo de "Desenvolvedor" ou não, e também qual o valor de seu salário.

*/

let funcionario = {
    nome: "João",
    idade: 30,
    cargo: "Desenvolvedor",
    salario: 3000,
    experiencia: 5
};

function verificarCargo(funcionario){
    for(let key in funcionario){
        if(key === "cargo" && funcionario[key] === "Desenvolvedor"){
            console.log(`${funcionario.nome} é um ${funcionario.cargo} e ganha R$${funcionario.salario}`);
        }
    }
}

verificarCargo(funcionario)