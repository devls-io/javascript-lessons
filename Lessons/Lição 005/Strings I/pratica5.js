/* Pratica 5 - Combinação com Operadores Lógicos
Descrição: Valide uma entrada de usuário para verificar se não está vazia e contém pelo menos 5 caracteres. Exiba uma mensagem apropriada caso a validação falhe.
*/

let entradaUsuario = ""

if(entradaUsuario.length === 0 || entradaUsuario.length < 5){
    console.log("A entrada não pode estar vazia e deve ter pelo menos 5 caracteres")
} else{
    console.log("Acesso concedido!")
}