const frutas = ['manga', 'banana', 'manga', 'laranja', 'manga'];


const frutasUnicas = [...new Set(frutas)];
console.log(frutasUnicas); // ['manga', 'banana', 'laranja']

// remover duplicatas


let arr = [1, 2, 2, 3];
let set = new Set(arr);         // Set(3) {1, 2, 3}
let novoArray = [...set];       // [1, 2, 3]

