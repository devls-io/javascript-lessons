/* Desafio 3 - Crie um array de pedidos, onde cada pedido tem id, cliente, itens (array de produtos) e total.
Faça uma função que recebe o nome de um cliente e retorna todos os pedidos dele. */

const pedidos = [
    { id: 1, cliente: "Eliana", itens: ["Teclado", "Mouse"], total: 150 },
    { id: 2, cliente: "Bruno", itens: ["Monitor"], total: 600 },
    { id: 3, cliente: "Eliana", itens: ["Cadeira Gamer"], total: 1200 },
    { id: 4, cliente: "Carlos", itens: ["Headset"], total: 300 }
];

function verPedidos(array, nome){
    let pedido = array.filter(pessoa=> pessoa.cliente === nome)

    

    return pedido
}


console.log(verPedidos(pedidos, "Carlos"))

function deletarPedidoPorCliente(array, nome) {
  // encontra o índice do primeiro pedido do cliente
  const index = array.findIndex(pedido => pedido.cliente === nome);

  if(index !== -1) {
    array.splice(index, 1); // remove o pedido no índice encontrado
    console.log(`Pedido do cliente ${nome} removido!`);
  } else {
    console.log(`Nenhum pedido encontrado para o cliente ${nome}.`);
  }
}

deletarPedidoPorCliente(pedidos, "Eliana")

console.log(pedidos)
