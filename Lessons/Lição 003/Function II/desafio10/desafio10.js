/*
Desafio: Cálculo de Salário e Classificação de Funcionários
Você tem um array de funcionários, onde cada um tem nome, cargo e horas trabalhadas. O salário base é de R$15,00 por hora. Crie um programa que:

Calcule o salário de cada funcionário (horas trabalhadas * 15).
Classifique os funcionários com base no salário:
"Excelente" para salários maiores ou iguais a R$2000,00.
"Bom" para salários entre R$1500,00 e R$1999,99.
"Precisa melhorar" para salários menores que R$1500,00.
Exiba as informações no formato:
"Nome: João | Cargo: Desenvolvedor | Salário: R$2000.00 | Classificação: Excelente"
 */

let funcionarios = [
    { nome: "João", cargo: "Desenvolvedor", horasTrabalhadas: 200 },
    { nome: "Carlos", cargo: "Designer", horasTrabalhadas: 100 },
    { nome: "Lucia", cargo: "Gerente", horasTrabalhadas: 160 }
];

function calcularSalario(funcionario){
    funcionario.salario = funcionario.horasTrabalhadas * 15
    return funcionario.salario
}

function classificarFuncionario(array){
    array.forEach(funcionario=> { calcularSalario(funcionario)
        let status = funcionario.salario >= 2000 ? "Excelente" : funcionario.salario >= 1500 ? "Bom" : "Precisa Melhorar"

        let salarioFormatado = funcionario.salario.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

        console.log(`Nome: ${funcionario.nome} | Cargo: ${funcionario.cargo} | Salario: ${salarioFormatado} | Status: ${status}`)
    })
}

classificarFuncionario(funcionarios)

console.log(funcionarios)





