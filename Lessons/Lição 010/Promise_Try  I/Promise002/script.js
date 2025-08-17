// Async e Await

// Vamos fazer uma requisião de dados imaginária


// 1º Passo - criar a promisse
const carregarProdutos = () => {
    return new Promise((resolve, reject)=> {
        setTimeout(()=> {
            const sucesso = true

            if(sucesso){
                resolve([                                                      { id: 1, nome: 'Camiseta', preco: 29.99 },
                    { id: 2, nome: 'Calça Jeans', preco: 79.99 },
                    { id: 3, nome: 'Tênis', preco: 119.99 },])
            } else{
                reject("Erro ao carregar os produtos")
            }
        })
    }, 2000)
}

// 2º Passo Usar Async e Await para esperar a resposta

const exibirProdutos = async ()=> {
    try{
        // aguardando resposta
        const produtos = await carregarProdutos() // resposta
        console.log(`Produtos carregados com sucesso:`, produtos)

        // Agora podemos usar os dados que pegamos

        produtos.forEach(produto=> {
            console.log(`${produto.nome} - R$${produto.preco}`)
        })
    } catch(erro){
        console.error(`Falha ao carregar os produtos:`, erro)
    }
}

exibirProdutos()

