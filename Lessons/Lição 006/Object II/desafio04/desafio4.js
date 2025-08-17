/* Desafio 4 - Você tem um array de transações financeiras, onde cada transação possui:

id (número) → Identificador único da transação
descricao (string) → Descrição da transação
valor (número) → Valor da transação
tipo (string) → Pode ser "entrada" ou "saída"
Crie uma função que gera um relatório com a soma de todas as transações, dividindo entre entradas e saídas. Além disso, a função deve listar apenas as transações de "saída" que sejam superiores a 500. */

const transacoes = [
    { id: 1, descricao: "Venda de produto", valor: 1000, tipo: "entrada" },
    { id: 2, descricao: "Compra de materiais", valor: 700, tipo: "saída" },
    { id: 3, descricao: "Venda de serviço", valor: 500, tipo: "entrada" },
    { id: 4, descricao: "Aluguel do escritório", valor: 1500, tipo: "saída" },
    { id: 5, descricao: "Venda de produto", valor: 200, tipo: "entrada" }
];

function gerarRelatorioFinanceiro(array){
    let totalEntradas = 0;
    let totalSaidas= 0;

    let saidaAcima500 = array.filter(objeto => objeto.tipo === "saída" && objeto.valor > 500)

    for(let transacao of array){
        if(transacao.tipo === "entrada"){
            totalEntradas += transacao.valor
        } else{
            totalSaidas += transacao.valor
        }


        
    }

    return {
        "totalEntradas": totalEntradas,
        "totalSaidas": totalSaidas,
        "saidasAcima500": saidaAcima500
    }
}

console.log(gerarRelatorioFinanceiro(transacoes))


