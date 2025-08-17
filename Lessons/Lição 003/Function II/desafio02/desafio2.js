/*
Exercício: Análise de Compras de Clientes
Enunciado: Você trabalha em uma loja de produtos online e precisa analisar o histórico de compras de vários clientes. O histórico de compras é dado por um array de objetos, onde cada objeto representa um cliente com o nome e o valor total de suas compras. Sua tarefa é criar uma função que faça o seguinte:

Classificar os clientes com base no valor total de suas compras:
Se o valor for menor que 100, o cliente é "Cliente Econômico".
Se o valor estiver entre 100 e 500, o cliente é "Cliente Regular".
Se o valor for maior que 500, o cliente é "Cliente VIP".
Exibir uma mensagem personalizada para cada cliente com a classificação de acordo com o total das compras dele.
Requisitos:

Você deve criar uma função para classificar cada cliente.
Depois, criar outra função para percorrer o array de clientes e exibir a mensagem com a classificação de cada cliente.
*/

let clientes = [
    { nome: "Ana", totalCompras: 50 },
    { nome: "Bob", totalCompras: 150 },
    { nome: "Carlos", totalCompras: 600 },
    { nome: "Diana", totalCompras: 30 },
    { nome: "Eduardo", totalCompras: 450 }
];


function classificarCliente(cliente){
    return cliente.totalCompras < 100 ? `${cliente.nome} é um cliente Econômico!` : cliente.totalCompras >= 100 && cliente.totalCompras <= 500 ? `${cliente.nome} é um cliente Regular!` : `${cliente.nome} é um cliente VIP!!!`
}

function analisarCliente(array){
    array.forEach(cliente=> {console.log(classificarCliente(cliente))})
}

analisarCliente(clientes)




