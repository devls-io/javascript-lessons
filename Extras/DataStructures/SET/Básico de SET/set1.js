// SET é uma estrutura de dados que armazena valores únicos

const frutas = new Set();

frutas.add("Maça")
frutas.add("Banana")
frutas.add("Maçã") // ignorado pois já existe

// console.log([...frutas])

console.log(frutas)  // Set(2) { 'Maçã', 'Banana' }


/* 📘 Métodos úteis:

add(valor)
has(valor)
delete(valor)
clear()
size

*/