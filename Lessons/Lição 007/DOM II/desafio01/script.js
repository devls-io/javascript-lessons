const inputProduto = document.getElementById("produto")
const inputQuantidade = document.getElementById("quantidade")
const inputPreco = document.getElementById("preco")
const lista = document.getElementById("listaEstoque")
const botao = document.getElementById("botao")

let estoque = JSON.parse(localStorage.getItem('estoque')) || []
if(estoque.length !== 0){
    atualizarEstoque()
}

function adicionarProduto() {
    const produto = inputProduto.value.trim();
    const quantidade = parseInt(inputQuantidade.value.trim());
    const preco = parseFloat(inputPreco.value.trim());

    if (produto.length !== 0 && !isNaN(quantidade) && !isNaN(preco) && quantidade > 0 && preco > 0) {

        const valorTotal = quantidade * preco




        estoque.push({ produto, quantidade, preco, valorTotal });
        localStorage.setItem('estoque', JSON.stringify(estoque))
        // Limpa os campos de entrada
        inputProduto.value = '';
        inputQuantidade.value = '';
        inputPreco.value = '';
        atualizarEstoque(); // Atualiza a lista de estoque após adicionar o produto
        inputProduto.focus()
    } else {
        alert("Insira corretamente as informações nos campos abaixo!");
    }
}

function atualizarEstoque() {
    lista.innerHTML = ""; // Limpa a lista

    estoque.forEach((item, index) => {
        const li = document.createElement("li");
        li.textContent = `${item.produto} - Quantidade: ${item.quantidade} - Preço: R$ ${item.preco.toFixed(2).replace(".",",")} - Total: R$ ${item.valorTotal.toFixed(2).replace(".",",")}`;

        const botaoRemover = document.createElement("button");
        botaoRemover.textContent = "Remover";
        botaoRemover.addEventListener("click", function() {
            estoque.splice(index, 1); // Remove o item pelo índice
            localStorage.setItem('estoque', JSON.stringify(estoque))
            li.remove(); // Remove o item da lista visualmente
            inputProduto.focus(); // Restaura o foco no campo produto
        });

        li.appendChild(botaoRemover);
        lista.appendChild(li);
    });
}

botao.addEventListener("click", (e) => {
    e.preventDefault();
    adicionarProduto();
});




