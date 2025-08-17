let nome = "Leonardo"
let mensagem = `Seja bem vindo`

// Strings possuem indices

console.log(nome[0]) // L

// Métodos

console.log(nome.length) // 8

console.log(nome.toUpperCase())

console.log(nome.toLowerCase())


let texto = "               Olá, Mundo!        "

console.log(texto.trim()) // remove espaços


// Includes

console.log(nome.includes("Leo")) // true
console.log(nome.includes("Ana")) // false


// IndexOf

console.log(nome.indexOf("o")) // 4
console.log(nome.indexOf("x")) // return  -1

// Slice - extrair uma parte da string

console.log(nome.slice(0,4)) // Leon
console.log(nome.slice(-4)) // ardo


// Replace


let saudacao = "Olá, Fulano!"
console.log(saudacao.replace("Fulano", "Leonardo"))


// Split

let frutas = "Maça, Banana, Laranja"
console.log(frutas.split(",")) // [ maça, banana, laranja]




// Validação:  isNaN + trim

console.log(isNaN("123")) // false 
console.log(isNan("abc")) // true




let entrada = " 123        "

if(!isNaN(entrada.trim())){
    console.log("Entrada Válida!")
} else{
    console.log("Entrada inválida!")
}


// Pad

let texto1 = "42";

console.log(texto1.padStart(5, "0")); // "00042" -> completa no início com zeros até ter 5 caracteres
console.log(texto1.padEnd(5, "."));   // "42..." -> completa no fim com pontos até ter 5 caracteres
