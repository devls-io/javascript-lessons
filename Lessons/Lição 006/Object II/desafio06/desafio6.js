// Desafio 6 - Um objeto dentro de outro objeto

/*

1º Acessar os dados como nome, email, cidade e tema
2º Atualizar dados do usuário como telefone, endereço e adicionar uma nova chave NASCIMENTO ao objeto do usuário

3º Função para exibir os dados do usuário
Crie uma função que recebe o objeto do usuário como parâmetro e retorna uma string formatada com o nome, email, cidade e tema.
*/



const usuario = {
    nome: "Carlos",
    idade: 30,

    contato: {
        email: "carlos@email.com",
        telefone: "1234-5678"
    },

    endereco: {
        rua: "Rua das Palmeiras",
        numero: 123,
        cidade: "São Paulo",
        estado: "SP"
    },

    preferencias: {
        tema: "escuro",
        notificacoes: true
    }

};

console.log(usuario.nome)
console.log(usuario.contato)
console.log("-----------------------------------------")
// Atualizar dados dos usuário

function atualizarDados(objeto, campo, chave, dado){
    objeto[campo][chave] = dado;

   return objeto;
}

function inserirDados(objeto, chave, dado){
    objeto[chave] = dado

    return objeto
}

inserirDados(usuario, "Nascimento", "2002-04-29")

atualizarDados(usuario, "contato", "telefone", "9876-5432")
atualizarDados(usuario, "endereco", "cidade", "Rio de Janeiro")
atualizarDados(usuario, "preferencias", "tema", "claro")

console.log(usuario)


// Função para mostrar os dados:

function mostrarDados(usuario){
    return `Nome: ${usuario.nome}\nEmail: ${usuario.contato.email}\nCidade: ${usuario.endereco.cidade}\nTema: ${usuario.preferencias.tema}`
}

console.log(mostrarDados(usuario))