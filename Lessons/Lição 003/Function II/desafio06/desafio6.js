/*
Crie uma função para calcular o total de vendas de cada funcionário.
Classifique os funcionários com base no total de vendas:
"Meta Atingida" se o total for maior ou igual a 2000.
"Abaixo da Meta" caso contrário.
Exiba uma mensagem personalizada com:
Nome, departamento, total de vendas e situação.
 */


let funcionarios = [
    { nome: "Gabriel", vendas: [300, 450, 500], departamento: "Comercial" },
    { nome: "Fernanda", vendas: [150, 200, 100], departamento: "Financeiro" },
    { nome: "Renata", vendas: [700, 800, 750], departamento: "Comercial" },
    { nome: "Paulo", vendas: [400, 300, 450], departamento: "Operacional" },
    { nome: "Camila", vendas: [900, 850, 1000], departamento: "Comercial" }
];

function totalVendas(vendas){
    let total = vendas.reduce((total, venda)=> total + venda, 0)
    return total
}

function relatorioFuncionario(array){
    array.forEach(funcionario => {
        let vendas = totalVendas(funcionario.vendas)
        let status = vendas > 2000 ? "Meta Atingida" : "Abaixo da Meta"

        let vendasFormatadas = vendas.toLocaleString('pt-Br', {style: 'currency', currency: 'BRL'})

        console.log(`Nome: ${funcionario.nome} | Departamento: ${funcionario.departamento} - total de vendas: ${vendasFormatadas} - Situação: ${status}`)
    })
}

relatorioFuncionario(funcionarios)