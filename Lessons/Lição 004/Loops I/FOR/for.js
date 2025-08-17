/*
Quando usar cada loop?
for: Quando sabemos o número de iterações.
while: Quando não sabemos quantas vezes será necessário iterar (a condição depende de algo dinâmico).
do...while: Quando queremos garantir que o código execute pelo menos uma vez.
for...of: Para iterar arrays ou strings.
for...in: Para iterar objetos.
*/


// Loop for

for(let i = 0; i < 5; i++){
    console.log(`Numero: ${i}`)
}


// Loop for...of

let frutas = ["Maça", "Banana", "Laranja"]
for(let fruta of frutas){ // para cada fruta de frutas....
    console.log(`Fruta: ${fruta}`)
}



// Loop for...in

let carro = { marca: "Toyota", modelo: "Corolla", ano: 2020 };
for (let key in carro) {
    console.log(`${key}: ${carro[key]}`);
}


