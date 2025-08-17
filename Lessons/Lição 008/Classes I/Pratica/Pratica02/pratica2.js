/*Exercício: Sistema de Cadastro de Produtos
Imagina um sistema de cadastro de produtos, onde alguns dados precisam ser protegidos e acessados de forma controlada, enquanto outros são públicos e podem ser manipulados diretamente.

Tarefas:
Classe Produto:
O nome do produto é público e pode ser acessado diretamente.
O preço do produto é privado e deve ser acessado ou alterado por meio de getters e setters (proteção para garantir que o preço não seja negativo).
O código do produto é privado, mas deve ser acessado com um getter. */

class Produto {
    #codigoProduto;  // Atributo privado
    #preco;  // Atributo privado
  
    constructor(nome, codigoProduto, preco) {
      this.nome = nome;  
      this.#codigoProduto = codigoProduto; 
      this.#preco = preco; 
    }
  
 
    getcodigoProduto() {
      return this.#codigoProduto;
    }
  
  
    getpreco() {
      return this.#preco;
    }

    setpreco(valor) {
      if (valor >= 0) {
        this.#preco = valor;
      } else {
        console.log("O preço não pode ser negativo");
      }
    }
  
    
    mostrarInfo() {
      console.log(`Produto: ${this.nome}, Código: ${this.#codigoProduto}, Preço: R$${this.#preco.toFixed(2)}`);
    }
  }
  
  const produto1 = new Produto("Cadeira Gamer", "A123", 450.00);
  produto1.mostrarInfo();
  
  produto1.preco = 500.00
 

  produto1.mostrarInfo();
  
  

  