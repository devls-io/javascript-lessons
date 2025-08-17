const numeros = [1, 1, 1, 2, 2,3,4,5,6,7,8,9]

// Array em SET
const numerosUnicos = new Set(numeros)

console.log(numerosUnicos) // Set(5) { 1, 2, 3, 4, 5 }




// ---------------------------------------------- // 

const numerosArray = [...numerosUnicos]

console.log(numerosArray)