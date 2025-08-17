let nomes = ["Leonardo", "Beatriz", "Helena"]

nomes.forEach((nome) => (console.log(`Olá ${nome}`)))



/* 

array.forEach((currentValue, index, array) => {
    // lógica aqui
});



*/

let produtos = ["maçã", "banana", "laranja"];

produtos.forEach((produto, indice, listaCompleta) => {
    console.log(`Produto: ${produto}, Índice: ${indice}, Lista: ${listaCompleta}`);
});
