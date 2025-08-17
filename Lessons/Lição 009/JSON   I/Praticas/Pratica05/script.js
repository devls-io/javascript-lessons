class Produto{
    constructor(nome, quantidade){
        this.nome = nome
        this.quantidade = quantidade
    }
}

class Listagem{
    constructor(){
        this.produtos = this.carregarProdutos()
    }

    adicionarProduto(produto){
        let nomeItem = this.produtos.find(i=> i.nome === produto.nome)

        if(nomeItem){
            alert("Esse produto já existe")
        } else{
            this.produtos.push(produto)
            this.salvarProdutos()
        }
    }

    removerProduto(index){
        this.produtos.splice(index, 1)
        this.salvarProdutos()
    }

    salvarProdutos(){
        localStorage.setItem('produtos', JSON.stringify(this.produtos))
    }

    carregarProdutos(){
        const produtosSalvos = localStorage.getItem('produtos')
        if(produtosSalvos){
            const parsed = JSON.parse(produtosSalvos)
            
        // converter objetos simples em instâncias da classe Produto pois ao salvar no Storage eles deixaram de ser instancias da classe Produto
        return parsed.map(p => new Produto(p.nome, p.quantidade))
        } else{
            return []
        }
    }

    atualizarLista(lista){
        lista.innerHTML = ""

        this.produtos.forEach((item, index)=> {
            const li = document.createElement("li")
            li.textContent = `Nome: ${item.nome} | Quantidade: ${item.quantidade}`

            const botaoRemover = document.createElement("button")
            botaoRemover.textContent = "Remover"
            botaoRemover.addEventListener("click" , ()=> {
                this.removerProduto(index)
                li.remove()
            })

            li.appendChild(botaoRemover)
            lista.appendChild(li)

        })


    }
}

class App{
    constructor(){
        this.formulario = document.getElementById("form")
        this.minhaLista = new Listagem() // temos nossa lista
        this.lista = document.getElementById("listaItens")
        this.init()
    }

    init(){

        this.minhaLista.atualizarLista(this.lista)
        this.formulario.addEventListener("submit", (e)=> {
            e.preventDefault()

            const nomeProduto = document.getElementById("campoNome").value
            const quantidadeProduto = document.getElementById("campoQuantidade").value

            if(nomeProduto && quantidadeProduto > 0){
                const produto = new Produto(nomeProduto, quantidadeProduto)

                this.minhaLista.adicionarProduto(produto)
                this.formulario.reset()
                document.getElementById('campoNome').focus()
                this.minhaLista.atualizarLista(this.lista)
            } else{
                alert("Por favor, preencha os campos corretamente")
            }
        })
    }
}

const myApp = new App()


