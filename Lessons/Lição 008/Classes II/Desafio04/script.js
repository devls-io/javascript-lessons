const produtosContainer = document.getElementById("produtosContainer")
const botaoVisualizarLista = document.getElementById("visualizarLista")

const carrinhoContainer = document.getElementById("carrinhoContainer")


const listaItens = document.getElementById("listaItens")
const totalCompra = document.getElementById("totalCompra")




class Produto{
    constructor(nome, valor, imagem){
        this.nome = nome
        this.valor = valor
        this.imagem = imagem
    }

    criarElemento(){
        const produtoDiv = document.createElement("div")
        produtoDiv.classList.add("produto")

        const produtoImagem = document.createElement("img");
        produtoImagem.src = this.imagem
        produtoImagem.alt = this.nome
        produtoImagem.classList.add("produtoImagem")

        const produtoNome = document.createElement("p")
        produtoNome.textContent = `Produto: ${this.nome}`

        const produtoValor = document.createElement("p")
        produtoValor.textContent = `R$${this.valor.toFixed(2).replace(".",",")}`

        const adicionarAoCarrinho = document.createElement("button")
        adicionarAoCarrinho.textContent = "Adicionar ao Carrinho"

        adicionarAoCarrinho.addEventListener("click", ()=> {
            carrinho.adicionarProduto(this);
            modal.abrir(`Produto ${this.nome} adicionado ao carrinho!`)
        })

        produtoDiv.append(produtoImagem, produtoNome, produtoValor, adicionarAoCarrinho)

        return produtoDiv


    }
}


class Carrinho{
    constructor(){
        this.itens = [];
    }

    adicionarProduto(produto){
        let itemEncontrado = this.itens.find(item=> item.nome === produto.nome);

        if(itemEncontrado){
            itemEncontrado.quantidade++
        } else{
            this.itens.push({...produto, quantidade: 1})
        }
        this.atualizarCarrinho()
    }

    atualizarCarrinho(){
        listaItens.innerHTML = ""

        this.itens.forEach((item, index)=> {
            const li = document.createElement("li")

            li.innerHTML = `<span class="spanTexto">Produto: ${item.nome} - Preço Unitário: R$ ${item.valor.toFixed(2)} </span>`;

            const btnAdicionar = document.createElement("button")
            btnAdicionar.classList.add("btnQuantidade"); 
            btnAdicionar.textContent = "+"
            btnAdicionar.addEventListener("click", ()=>{
                item.quantidade++
                this.atualizarCarrinho()
            })

            // Span Remover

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
                    this.itens.splice(index, 1)
                }

                this.atualizarCarrinho()
            })

            li.appendChild(btnAdicionar)
            li.appendChild(spanQuantidade)
            li.appendChild(btnRemover)

            listaItens.appendChild(li)


        })
            
        const total = this.itens.reduce((acc, item) => {
            return acc + item.valor * item.quantidade;  
        }, 0);

        totalCompra.textContent = `Total da Compra: R$ ${total.toFixed(2).replace(".",",")}`

        listaItens.style.display = "block";
        totalCompra.style.display = "block";
        
        

    }
}


class Modal{
    constructor(){
        this.modal = document.getElementById("modal")
        this.modalMessage = document.getElementById("modal-message")
        this.btnFechar = document.getElementById("fecharModal")

        this.btnFechar.addEventListener("click", () => this.fechar());

        window.addEventListener("click", (event) => {
            if (event.target === this.modal) this.fechar();
        });
    }

    abrir(mensagem){
        this.modalMessage.textContent = mensagem
        this.modal.style.display = "flex"
    }

    fechar(){
        this.modal.style.display = "none"
    }
}


const modal = new Modal()

const carrinho = new Carrinho()


// Controlar se quer abrir ou fechar a lista:  

botaoVisualizarLista.addEventListener("click", () => {
    if (getComputedStyle(carrinhoContainer).display === "none") {
        carrinhoContainer.style.display = "block";
    } else {
        carrinhoContainer.style.display = "none";
    }
    carrinho.atualizarCarrinho() // exibe a lista
});

const produtos = [
    new Produto("Camisa", 50.00, "img/shirt-clothes-svgrepo-com.svg"),
    new Produto("Shorts", 35.00, "img/shorts-pants-svgrepo-com.svg"),
    new Produto("Boné", 35.00, "img/cap-svgrepo-com.svg"),
    new Produto("Calça", 55.00, "img/jeans-pants-svgrepo-com.svg"),
    new Produto("Tênis", 200.00, "img/sneakers-svgrepo-com.svg"),
    new Produto("Vestido", 160.00, "img/dress-svgrepo-com.svg"),
    new Produto("Jaqueta", 120.00, "img/coat-jacket-svgrepo-com.svg"),
    new Produto("Meias", 15.00, "img/socks-svgrepo-com.svg")
];

produtos.forEach(produto=> produtosContainer.appendChild(produto.criarElemento()))

