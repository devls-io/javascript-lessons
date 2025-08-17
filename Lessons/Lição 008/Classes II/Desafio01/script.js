const lista = document.getElementById("listaEstoque")
const botaoOrdenar = document.getElementById("ordenar");


class Produto{
    constructor(nome, quantidade, preco){
        this.nome = nome
        this.quantidade = quantidade
        this.preco = preco
        this.valorTotal = this.calcularValorTotal()

    }

    calcularValorTotal(){
        return this.quantidade * this.preco
    }
    

}

class Estoque{
    constructor(){
        this.produtos = this.carregarDoLocalStorage() || [] // armazena os objetos
    }

    adicionarProduto(produto){
        this.produtos.push(produto)
        this.salvarLocalStorage();
    }

    ordenarPorNome(){
        this.produtos.sort((a,b)=> a.nome.localeCompare(b.nome))
        this.atualizarLista(lista)
    }

    salvarLocalStorage(){
        localStorage.setItem('estoque', JSON.stringify(this.produtos))
    }

    carregarDoLocalStorage(){
        const dados = JSON.parse(localStorage.getItem('estoque'))

        if(Array.isArray(dados)){
            return dados.map(p=> new Produto(p.nome, p.quantidade, p.preco))
        }

        return null // sem dados 
        
    }

    atualizarLista(listaElement){
        listaElement.innerHTML = ""

        this.produtos.forEach((produto, index)=> {
            const li = document.createElement("li");
            li.textContent = `${produto.nome} - Quantidade: ${produto.quantidade} - Preço: R$ ${produto.preco.toFixed(2).replace(".",",")} - Total: R$ ${produto.valorTotal.toFixed(2).replace(".",",")}`;

            const botaoRemover = document.createElement("button")
            botaoRemover.textContent = "Remover"
            botaoRemover.addEventListener("click", ()=> {
                this.produtos.splice(index,1)
                this.salvarLocalStorage();
                this.atualizarLista(listaElement)
            })

            li.appendChild(botaoRemover)
            listaElement.appendChild(li)

        })
    }
}



// Instanciar nosso estoque

const estoque = new Estoque() // Representa um array vazio





// Exibir lista ao carregar a página
estoque.atualizarLista(lista);



// Capturar os dados do usuário

const formProduto = document.getElementById("formProduto");

formProduto.addEventListener("submit", (e)=> {
    e.preventDefault()

    const nomeProduto = document.getElementById("produto").value.trim()
    const quantidade = parseInt(document.getElementById("quantidade").value.trim())
    const preco = parseFloat(document.getElementById("preco").value.trim())

    // Verificar

    if(nomeProduto.length !== 0 && !isNaN(quantidade) && !isNaN(preco) && quantidade > 0 && preco > 0){
        const novoProduto = new Produto(nomeProduto, quantidade, preco);

        estoque.adicionarProduto(novoProduto)

        formProduto.reset()

        estoque.atualizarLista(lista)
    } else{
        alert("Por favor, preencha os campos corretamente")
    }

})


botaoOrdenar.addEventListener("click", () => {
    estoque.ordenarPorNome(); // Chama o método que ordena os produtos
});