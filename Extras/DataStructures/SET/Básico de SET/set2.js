const numeros = new Set();

numeros.add(10)
numeros.add(20);
numeros.add(30);
numeros.add(10) // ignorado

console.log(numeros.has(20)) // true

console.log(numeros.has(40)) // false

numeros.delete(10)
console.log(numeros) // Set(2) { 20, 30 }

console.log(numeros.size) // 2