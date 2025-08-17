// const produtosContainer = document.getElementById("produtosContainer");

// let produtos = [
//     {nome: "Camiseta", preco: 50.00},
//     {nome: "Boné", preco: 20.00},
//     {nome: "Shorts", preco: 25.00},
    
// ];

// // Exibir produtos
// produtos.forEach((produto, index) => {
//     const produtoDiv = document.createElement("div");
//     produtoDiv.classList.add("produto");

//     const nomeProduto = document.createElement("p");
//     nomeProduto.textContent = `Produto: ${produto.nome}`;

//     const precoProduto = document.createElement("p");
//     precoProduto.textContent = `Preço: R$ ${produto.preco.toFixed(2)}`;

//     const botaoAdicionar = document.createElement("button");
//     botaoAdicionar.textContent = "Adicionar ao Carrinho";

//     botaoAdicionar.addEventListener("click", function(){
//         adicionarAoCarrinho(produto);
//         alert(`${produto.nome} adicionado ao carrinho`);
//     });

//     produtoDiv.appendChild(nomeProduto);
//     produtoDiv.appendChild(precoProduto);
//     produtoDiv.appendChild(botaoAdicionar);
//     produtosContainer.appendChild(produtoDiv);
// });

// let carrinhoCompras = {};

// // Função para adicionar produto ao carrinho
// function adicionarAoCarrinho(produto){
//     if (carrinhoCompras[produto.nome]) {
//         carrinhoCompras[produto.nome].quantidade += 1;
//     } else {
//         carrinhoCompras[produto.nome] = {
//             produto: produto,
//             quantidade: 1
//         };
//     }
//     atualizarCarrinho();
// }

// // Função para atualizar o carrinho
// function atualizarCarrinho(){
//     const carrinhoContainer = document.getElementById("carrinhoContainer");
//     carrinhoContainer.innerHTML = ""; 

    
//     for (let produtoNome in carrinhoCompras) {
//         const itemCarrinho = document.createElement("div");
//         const produto = carrinhoCompras[produtoNome].produto;
//         const quantidade = carrinhoCompras[produtoNome].quantidade;
        
//         itemCarrinho.textContent = `(${quantidade}) ${produto.nome} - R$ ${produto.preco.toFixed(2)}`;
//         carrinhoContainer.appendChild(itemCarrinho);
//     }

    
//     const total = Object.values(carrinhoCompras).reduce((acc, item) => acc + item.produto.preco * item.quantidade, 0);
//     const totalCarrinho = document.getElementById("totalCarrinho");
//     totalCarrinho.textContent = `Total: R$ ${total.toFixed(2)}`;
// }
