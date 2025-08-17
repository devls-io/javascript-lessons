// Usado no lugar de reduce comum com o objetivo de contar ocorrencias

const estoque = [
  { nome: "Camiseta", categoria: "Roupas" },
  { nome: "Calça", categoria: "Roupas" },
  { nome: "Mouse", categoria: "Eletrônicos" },
  { nome: "Teclado", categoria: "Eletrônicos" },
  { nome: "Livro", categoria: "Livros" },
];

const mapa = new Map()

for(const item of estoque){
    const categ = item.categoria
    //               Na primeira chamada vale 0 + 1
    mapa.set(categ, (mapa.get(categ) || 0) + 1  )
}

// Convertendo de volta para objeto simples

const contagemObjetos = Object.fromEntries(mapa)
console.log(contagemObjetos)
