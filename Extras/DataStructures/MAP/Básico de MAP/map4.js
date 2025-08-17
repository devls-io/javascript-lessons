// Transformando um array de produtos em um MAP!

const produtos = [
  { nome: "Camisa", preco: 50, validade: "2025-01-01", categoria: "Roupas" },
  { nome: "Calça", preco: 120, validade: "2025-06-01", categoria: "Roupas" },
  { nome: "Boné", preco: 30, validade: "2024-12-31", categoria: "Acessórios" }
];


// Para ser um map precisa ser um par de chave e valor onde a chave será o nome e o valor é o restante.

const mapProdutos = new Map(
    produtos.map(produto=> [produtos.nome, {preco: produto.preco, validade: produto.validade, categoria: produto.categoria}])
)

/*
[
  ["Camisa", { preco: 50, validade: "2025-01-01", categoria: "Roupas" }],
  ["Calça", { preco: 120, validade: "2025-06-01", categoria: "Roupas" }],
  ["Boné", { preco: 30, validade: "2024-12-31", categoria: "Acessórios" }]
]

*/