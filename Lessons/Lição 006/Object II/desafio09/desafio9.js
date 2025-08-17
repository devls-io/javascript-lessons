/* Desafio 9 - Tabela de Hash complexa
amos construir passo a passo uma tabela de hash para armazenar informações de jogadores usando um objeto, onde o ID será a chave, e o valor será outro objeto contendo o Nome, Nacionalidade, Idade e Level do jogador.

*/

// Passo 1º Criando um objeto vazio

let jogadores = {}


function adicionarJogador(id,nome,nacionalidade,idade,level){
    jogadores[id] = {
        nome: nome,
        nacionalidade: nacionalidade,
        idade: idade,
        level: level
    }
}


adicionarJogador(1, "Carlos", "Brasil", 25, 5)
adicionarJogador(2,"Vanilda", "Brasil", 32, 20)
adicionarJogador(3,"Brian", "EUA", 18, 42)

console.log(jogadores)

// Para vizualizar um jogador, basta usar o ID dele

console.log(jogadores[2])


// Removendo um jogador através de seu ID

function removerJogador(id){
    if(jogadores[id]){
        delete jogadores[id]
        console.log(`Jogador com ID ${id} removido!`)
    } else{
        console.log("ID não encontrado!")
    }
}
removerJogador(2)

console.log(jogadores)


// Atualizar o Level do jogador

function atualizarLevel(id, newLevel){
    if(jogadores[id]){
        jogadores[id].level = newLevel
        console.log(`Level do jogador ${id} atualizado para ${newLevel}`);
    } else {
        console.log("Jogador não encontrado.");
    
    }
}

atualizarLevel(1, 1)