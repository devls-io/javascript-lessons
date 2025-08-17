/* Desafio 2 - Validação de Senha 

Crie uma variável senhaCorreta com uma senha de sua escolha.
Solicite ao usuário (através de uma variável definida por você) uma senha.
Compare a senha inserida com a senha correta.
Se a senha estiver errada, mostre uma mensagem de erro e permita que o usuário tente novamente até que ele atinja o limite de 3 tentativas.
Caso o usuário não consiga acertar a senha em 3 tentativas, mostre a mensagem "Acesso bloqueado!".
Caso o usuário acerte, mostre a mensagem "Acesso concedido!".
(Opcional) Aplique trim() para garantir que a entrada não tenha espaços extras.


*/

let senhaCorreta = "senha123";

function validarSenha(){
    let tentativasRestantes = 3;

    
    let senha = window.prompt("Digite a sua senha:");

    while(tentativasRestantes > 0){
        if(senha.trim() === senhaCorreta){
            console.log("Acesso Concedido");
            break; 

        } else {
            tentativasRestantes--
            if(tentativasRestantes > 0){
                console.log(`Senha incorreta! Restam ${tentativasRestantes} tentativas.`);
                senha = window.prompt("Digite sua senha: "); 
            } else {
                console.log("Acesso bloqueado!");
            }
        }
    }
}

validarSenha();
