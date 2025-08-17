// Função para remover duplicatas

function removerDuplicatas(arr){
    return [...new Set(arr)]
}

let array = [1, 1, 2, 3, 3, 4]

console.log(removerDuplicatas(array))