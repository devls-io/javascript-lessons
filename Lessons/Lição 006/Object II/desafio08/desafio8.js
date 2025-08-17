/* Desafio 8 - Objetos como Mapas (Tabela de Hash):


 Criar um objeto que funcione como uma tabela de hash para associar chaves a valores. Por exemplo, um sistema de cadastro onde você pode adicionar, remover ou buscar elementos de acordo com uma chave única. */

 // Objeto JS como se fosse uma tabela, onde as chaves estão associadas a valores


 // Sistema de cadastro usando objeto como mapa

 let cadastro = {}

 function adicionarUsuario(id,nome){
    if(cadastro[id]){
        console.log("ID já cadastrado")
    } else{
        cadastro[id] = nome;
        console.log(`Usuário ${nome} com ID ${id} adicionado.`)
    }   
 }

function removerUsuario(id){
    if(cadastro[id]){
        // Propriedade Unica do objeto que deleta uma chave 
        delete cadastro[id]
        console.log(`Usuário com ID ${id} removido.`)
    } else{
        console.log("Usuário não encontrado.");
    }
}


function buscarUsuario(id){
    if(cadastro[id]){
        return cadastro[id]
    }else {
        return "Usuário não encontrado.";
    }
}

adicionarUsuario(1, "Carlos")
adicionarUsuario(2, "Maria")

console.log(cadastro)

console.log(buscarUsuario(2))

removerUsuario(2)

console.log(cadastro)