/*Exercício 6: Gerenciando um Catálogo de Produtos
Crie um sistema simples para gerenciar um catálogo de produtos usando uma classe Produto e um array para armazenar os produtos.

Requisitos:
1️⃣ Criar a classe Produto com os atributos: nome, preco e categoria.
2️⃣ Criar um array catalogo para armazenar os produtos.
3️⃣ Criar um método para adicionar novos produtos ao catálogo.
4️⃣ Criar um método para listar todos os produtos.
5️⃣ Criar um método para buscar produtos por categoria.
*/


class Produto{
    nome;
    preco;
    categoria;

    static catalogo = []



    constructor(nome,preco,categoria){
        this.nome = nome;
        this.preco = preco;
        this.categoria = categoria;
        Produto.catalogo.push(this)
    }

   static listarProdutos(){
        Produto.catalogo.forEach(produto => {
        console.log(`Nome: ${produto.nome} | Preço: R$${produto.preco.toFixed(2)} | Categoria: ${produto.categoria}`);
    });
    

    }

    static buscarProdutos(categoriaProduto) {
        let filtroProdutos = Produto.catalogo.filter(i => i.categoria === categoriaProduto);
    
        if(filtroProdutos.length > 0) {
            filtroProdutos.forEach(produto => {
                console.log(`Nome: ${produto.nome} | Preço: R$${produto.preco.toFixed(2)} | Categoria: ${produto.categoria}`);
            });
        } else {
            console.log("Nenhum produto encontrado nessa categoria.");
        }
    
        return filtroProdutos; 
    }
    

    static aumentarPreco(percentual){
        Produto.catalogo.forEach(produto => {
            produto.preco += produto.preco * (percentual / 100)
        })
    }


    static removerProduto(nomeProduto){
        let index = Produto.catalogo.findIndex(i => i.nome === nomeProduto)

        if(index !== -1){
            Produto.catalogo.splice(index, 1)
        } else{
            console.log("Esse produto não foi encontrado no catalogo")
        }
    }



    static calcularTotal(){
      let total =  Produto.catalogo.reduce((acumulador, item)=> acumulador + item.preco, 0)

        return total
    }

  
    
}


const produto1 = new Produto("Sofá", 1200, "Móveis")
const produto2 = new Produto("Geladeira", 3000, "Eletrodomésticos")

Produto.listarProdutos()
console.log("------------------------------")

Produto.buscarProdutos("Móveis")


console.log("------------------------------")


console.log(Produto.calcularTotal())







/* Outra maneira de exibir os produtos sem a referencia de sua Instancia é usando  
  console.log(JSON.stringify(Produto.catalogo, null, 2)); */


