/* Desafio 2 - Cadastro de Usuários

Crie um array de usuários, onde cada usuário tem nome, idade e status (ativo ou inativo).
Crie uma função que recebe esse array e retorna apenas os usuários ativos, organizados por idade crescente. */

const usuarios = [
    { nome: "Liz", idade: 25, status: "ativo" },
    { nome: "Bruno", idade: 30, status: "inativo" },
    { nome: "Carlos", idade: 22, status: "ativo" },
    { nome: "Diana", idade: 28, status: "ativo" },
    { nome: "Eduardo", idade: 35, status: "inativo" }
];

function filtroAtivos(array){
    let listaAtivos = array.filter(objeto=> objeto.status === "ativo").sort((a,b)=> a.idade - b.idade)

    return listaAtivos
}

console.log(filtroAtivos(usuarios))