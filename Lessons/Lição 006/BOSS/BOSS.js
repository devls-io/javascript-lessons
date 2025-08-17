/*

Desafio BOSS - Sistema de Cadastro de Funcionários
Objetivo: Criar um sistema de cadastro de funcionários, onde cada funcionário possui informações pessoais e profissionais. Além disso, deve ser possível realizar operações como adicionar, atualizar e remover dados dos funcionários. O sistema também deve permitir buscar informações específicas de um funcionário.

Especificações:

O sistema terá um objeto de funcionários onde cada chave será um ID de funcionário e o valor será um objeto contendo informações sobre o funcionário.
Cada funcionário deve ter as seguintes informações: nome, cargo, salário, data de admissão e endereço (que será outro objeto com rua, cidade e estado).
Através do ID do funcionário, será possível:
Adicionar um novo funcionário.
Atualizar informações de um funcionário.
Remover um funcionário.
Mostrar as informações de um funcionário.
Buscar funcionários por cargo ou cidade.

*/


let cadastroFuncionarios = {}

function cadastrarFuncionario(id, nome, cargo, salario, admissao, rua, cidade, estado){
    cadastroFuncionarios[id]= {
        nome: nome,
        cargo: cargo,
        salario: salario,
        admissao: admissao,

        endereco: {
            rua: rua,
            cidade: cidade,
            estado: estado
        }
    }
}

cadastrarFuncionario(1, "Leonardo", "Desenvolvedor", 5000, "2025-04-29", "Travessa Sonhos", "São Paulo", "Sp")

cadastrarFuncionario(2, "Ana", "Bailarina", 12000, "2022-01-9", "Travessa do Limão", "São Paulo", "Sp")

cadastrarFuncionario(3, "Pedro", "Jornalista", 6000, "2020-09-24", "Travessa do Panda", "Campinas", "Sp")

cadastrarFuncionario(4, "Bruno", "Desenvolvedor", 7000, "2016-02-31", "Travessa do Marisco", "São Paulo", "Sp")






console.log(cadastroFuncionarios)



// Atualizar Dados de Funcionario

function atualizarDados(id, dado, novoDado){
    if(cadastroFuncionarios[id]){
        switch(dado){
            case "nome":
                cadastroFuncionarios[id].nome = novoDado;
                break;
            case "cargo":
                cadastroFuncionarios[id].cargo = novoDado;
                break;
            case "salario":
                cadastroFuncionarios[id].salario = novoDado;
                break;
            case "admissao":
                cadastroFuncionarios[id].admissao = novoDado;
                break;
            case "rua":
                cadastroFuncionarios[id].endereco.rua = novoDado;
                break;
            case "cidade":
                cadastroFuncionarios[id].endereco.cidade = novoDado;
                break;
            case "estado":
                cadastroFuncionarios[id].endereco.estado = novoDado;
                break;
            default:
                console.log("Algo de errado não está certo!");
        }
    } else {
        console.log("Funcionário não encontrado!");
    }
}

atualizarDados(1, "salario", 7000)

console.log(cadastroFuncionarios)



// Remover Funcionário

function removerFuncionario(id){
    if(cadastroFuncionarios[id]){
        console.log(`O funcionário com o id ${id} e nome ${cadastroFuncionarios[id].nome} foi deletado da lista`)
        delete cadastroFuncionarios[id]
        
    } else{
        console.log("Nenhum funcionário com esse ID está presente na lista!")
    }
}

// Mostrar Funcionario
function mostrarFuncionario(id){
    if(cadastroFuncionarios[id]){
        console.log(cadastroFuncionarios[id])
    } else{
        console.log("Nenhum funcionário com esse ID está presente na lista!")
    }
}

// Buscar Funcionário

function buscarFuncionarios(dado, info) {
    let novaLista = [];

    for (let id in cadastroFuncionarios) {
        let funcionario = cadastroFuncionarios[id];

        // Verifica se está buscando um dado dentro do endereço
        if (dado === "cidade" && funcionario.endereco.cidade === info) {
            novaLista.push(funcionario);
        } else if (dado === "cargo" && funcionario.cargo === info) {
            novaLista.push(funcionario);
        }
    }

    if (novaLista.length === 0) {
        console.log("Nenhum funcionário encontrado com esse critério.");
    }

    return novaLista;
}


console.log("-----------------------------------------------------")
console.log(buscarFuncionarios("cargo", "Desenvolvedor"))














