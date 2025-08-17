/* Desafio 8 - Validação com ReGex

Nesse exercecicio veremos como validar um email  usando um padrão regex

Criamos um array de pessoas com dados como nome, email, e idade.
Vamos criar uma função para validar os emails usando Regex.
A função vai percorrer o array e verificar se o email de cada pessoa é válido ou não.
Finalmente, vamos exibir um resultado que mostra se o email de cada pessoa está correto ou não.

*/

const pessoas = [
    { nome: "Lucas", email: "lucas@dominio.com", idade: 28 },
    { nome: "Gabriela", email: "gabriela@dominio.com", idade: 34 },
    { nome: "Ricardo", email: "ricardo@dominio", idade: 25 }
];

function validarEmail(email){
    const regex =  /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return regex.test(email)
}



function verificarDados(array){
    for(let pessoa of array){
        const emailValido = validarEmail(pessoa.email)

        if(emailValido){
            console.log(`${pessoa.nome} tem um email válido: ${pessoa.email}`);
        } else{
            console.log(`${pessoa.nome} tem um email inválido: ${pessoa.email}`);
        }
    }
}


verificarDados(pessoas)


