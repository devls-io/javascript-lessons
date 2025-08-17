// Básico sobre funções em JS

// Declarativa
function somar(a,b){
    return a + b
}

console.log(somar(2,3))

// Anônima

const soma = function(a,b){
    return a + b
}

console.log(soma(2,3))

// Arrow

const sum = (a,b)=> a + b

console.log(sum(2,3))


// Parâmetros Padrão

function cumprimentar(nome="Visitante"){
    console.log(`Olá, ${nome}`)
}

cumprimentar() // Saída: "Olá, Visitante!"
cumprimentar("Leonardo") // "Olá, Leonardo!"


// Operador Rest (...)

function somandoNumeros(...numeros){
    return numeros.reduce((total,numero)=> total+numero,0)
}

console.log(somandoNumeros(1,2,3,4,5))
console.log(somandoNumeros(2,4))