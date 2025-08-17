/* Pratica 2 - Formatando Titulos */



let titulo = "javascript é incrivel"

let palavras = titulo.split(" ")

for(let i = 0; i < palavras.length; i++){
    let primeiraLetra = palavras[i].substring(0,1).toUpperCase()
    let restante = palavras[i].substring(1).toLowerCase()

    palavras[i] = primeiraLetra + restante
}

let tituloFormatado = palavras.join(" ")

console.log(tituloFormatado)