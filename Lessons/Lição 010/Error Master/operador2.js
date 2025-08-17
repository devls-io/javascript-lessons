// Operador Nullish Coalescing - Definir um default para uma variável caso seja null ou undefined

const nome = null

const nomeDefault = nome ?? "Visitante";

console.log(nomeDefault)  // "Visitante"



/* IMPORTANTE Diferença entre  ??  e  ||  

 || retorna o valor da direita caso o da esquerda seja FALSY

 Valores falsy:   false , 0 , null, undefined, NaN, ""   

*/

const zero = 0

console.log(zero || 42)  // 42 porque 0 é falsy
console.log(zero ?? 42)  // 0 (porque 0 não é null e nem undefined)


