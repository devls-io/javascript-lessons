// EM JS, objetos funcionam bem para armazenar pares de chave e valor mas tem limitações, eles não garantem ordem de inserção e é dificil saber quantos pares existem

// Com map podemos resolver isso

// .set(), .get(), .has(), .delete(). 🧾

const usuarios = new Map();

usuarios.set(1, 'Leonardo');
usuarios.set(2, 'Maria');
usuarios.set(3, 'João');


// Acessando:

console.log(usuarios.get(2)); // Maria

console.log(usuarios.has(3)); // true

usuarios.delete(1); 

// Iterando sobre um map

 for (let [id,nome] of usuarios){
    console.log(`${id}: ${nome}`)
} 


// Destructuring

