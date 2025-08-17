// Buscar valores com SET mas manter o array intacto

function buscarValor(arr,valor){
    const conjunto = new Set(arr.map(item=> item.toLowerCase()));

    return conjunto.has(valor.toLowerCase());
}

const frutas = ["Maçã", "Banana", "Maçã", "Laranja"];

const resultado = buscarValor(frutas, "Banana")

console.log(resultado)

