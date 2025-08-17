const produtosContainer = document.getElementById("produtosContainer")

const botaoVisualizarLista = document.getElementById("visualizarLista")

const carrinhoContainer = document.getElementById("carrinhoContainer")

const tituloLista = document.getElementById("tituloLista")

const listaItens = document.getElementById("listaItens")

const totalCompra = document.getElementById("totalCompra")

const imagensProdutos = {
    "Camisa": "img/Camisa.jpg",
    "Shorts": "img/Short.jpg",
    "Boné": "img/Boné.jpg",
    "Calça": "img/Calça.jpg"
}




let produtos = [
    {nome: "Camisa", valor: 50.00},
    {nome: "Shorts", valor: 35.00},
    {nome: "Boné", valor: 25.00},
    {nome: "Calça", valor: 45.00}
]


// Criar os produtos

produtos.forEach((produto)=>{
    const produtoDiv = document.createElement("div")
    produtoDiv.classList.add("produto")

    // Criando elemento imagem e pegando a imagem do map

    const produtoImagem = document.createElement("img")
    produtoImagem.src = imagensProdutos[produto.nome] // conseguimos exatamente o valor correto!
    produtoImagem.alt = produto.nome
    produtoImagem.classList.add("produtoImagem")
    
    const produtoNome = document.createElement("p")
    produtoNome.textContent = `Produto: ${produto.nome}`

    const produtoValor = document.createElement("p")
    produtoValor.textContent = ` R$ ${produto.valor.toFixed(2)}`

    const adicionarAoCarrinho = document.createElement("button")
    adicionarAoCarrinho.textContent = `Adicionar ao Carrinho`

    adicionarAoCarrinho.addEventListener("click", ()=>{
        adicionarProduto(produto)
        //alert(`Produto ${produto.nome} adicionado ao carrinho!`)
        abrirModal(`Produto ${produto.nome} adicionado ao carrinho!`)
    })

    produtoDiv.appendChild(produtoImagem)

    produtoDiv.appendChild(produtoNome)
    produtoDiv.appendChild(produtoValor)
    produtoDiv.appendChild(adicionarAoCarrinho)

    produtosContainer.appendChild(produtoDiv)


})


let carrinho = []

function adicionarProduto(produto){
    let itemEncontrado = carrinho.find(item=> item.nome === produto.nome)

    if(itemEncontrado){
        itemEncontrado.quantidade++
    } else{
        carrinho.push({...produto, quantidade: 1})
    }
    exibirListaProdutos()
    
}

function exibirListaProdutos(){
    listaItens.innerHTML = ""

    

    carrinho.forEach((item, index)=>{


        const li = document.createElement("li")


        
        li.innerHTML = `<span class="spanTexto">Produto: ${item.nome} - Preço Unitário: R$ ${item.valor.toFixed(2)} </span>`;

        const btnAdicionar = document.createElement("button")
        btnAdicionar.classList.add("btnQuantidade"); 
        btnAdicionar.textContent = "+"
        btnAdicionar.addEventListener("click", ()=>{
            item.quantidade++
            exibirListaProdutos() // Renderiza Lista
        })

        const spanQuantidade = document.createElement("span");
        spanQuantidade.classList.add("spanQuantidade")
        spanQuantidade.textContent = ` Quantidade: ${item.quantidade} `;

        const btnRemover = document.createElement("button")
        btnRemover.classList.add("btnQuantidade"); 
        btnRemover.textContent = "-"
        btnRemover.addEventListener("click", ()=>{
            if(item.quantidade > 1){
                item.quantidade--
            } else{
                carrinho.splice(index, 1)
            }

            exibirListaProdutos() // Renderiza Lista
        })


        li.appendChild(btnRemover);
        li.appendChild(spanQuantidade);
        li.appendChild(btnAdicionar);
        listaItens.appendChild(li);

        
        
    })

    const total = carrinho.reduce((acc, item) => acc + item.valor * item.quantidade, 0)
    totalCompra.textContent = `Total da Compra: R$ ${total.toFixed(2)}`

    listaItens.style.display = "block";
    totalCompra.style.display = "block";


}

botaoVisualizarLista.addEventListener("click", () => {
    if (getComputedStyle(carrinhoContainer).display === "none") {
        carrinhoContainer.style.display = "block";
    } else {
        carrinhoContainer.style.display = "none";
    }
    exibirListaProdutos();
});


// Modal 

const modal = document.getElementById("modal")
const btnFecharModal = document.getElementById("fecharModal")

// Abrindo o Modal

function abrirModal(mensagem){
    const modalMessage = document.getElementById("modal-message")
    modalMessage.textContent = mensagem
    modal.style.display = "flex"
}

btnFecharModal.addEventListener("click", ()=> {
    modal.style.display = "none"
})

window.addEventListener("click", (event)=>{
    if(event.target === modal){
        modal.style.display = "none"
    }
})