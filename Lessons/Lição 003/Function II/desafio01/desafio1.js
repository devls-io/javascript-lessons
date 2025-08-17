/*
Desafio 1: Análise de IMC para Pacientes
Objetivo: Trabalhar com um array de objetos, funções internas e condicionais para calcular o IMC dos pacientes e classificar se estão saudáveis, abaixo do peso ou com sobrepeso.

Enunciado:
Você é um médico responsável por analisar a saúde de vários pacientes de uma clínica. O hospital te forneceu um array com a ficha de pacientes, onde cada paciente tem o nome, peso e altura. Sua tarefa é:

Calcular o IMC de cada paciente.
Se o IMC estiver abaixo de 18.5, deve retornar "Abaixo do peso".
Se o IMC estiver entre 18.5 e 24.9, deve retornar "Peso normal".
Se o IMC estiver entre 25 e 29.9, deve retornar "Sobrepeso".
Se o IMC for superior a 30, deve retornar "Obesidade".
Crie uma função que percorre o array de pacientes e envia uma mensagem para cada um dizendo sua condição de saúde (baseada no IMC).
 */

let arrayPacientes = [
    { nome: "Leonardo", peso: 70, altura: 1.70 },
    { nome: "Maria", peso: 80, altura: 1.65 },
    { nome: "José", peso: 55, altura: 1.80 }
  ];


function calcularImc(paciente){
    const imc = paciente.peso / (paciente.altura * paciente.altura)
    return imc < 18.5 ? `${paciente.nome} está abaixo do peso!` : imc >= 18.5 && imc <= 24.9 ? `${paciente.nome} está com peso normal!` : imc >= 25 && imc <= 29.9 ? `${paciente.nome} está com sobrepeso!` : `${paciente.nome} está com obesidade!`
}

function analisarPaciente(array){
    array.forEach(paciente=> {console.log(calcularImc(paciente))})
}

analisarPaciente(arrayPacientes)


// filtrando acima do peso:



// filtrando saudáveis

function pacientesSaudaveis(array){
    return array.filter(paciente=> {
        const imc = paciente.peso / (paciente.altura * paciente.altura)
        return imc >= 18.5 && imc <= 24.9
    })
    
}

console.log(pacientesSaudaveis(arrayPacientes))
