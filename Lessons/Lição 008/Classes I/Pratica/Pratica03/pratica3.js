/*
Métodos Estáticos
Crie uma classe Venda com uma propriedade estática totalVendas. Cada vez que você criar uma instância de Venda, incremente totalVendas. Crie um método estático mostrarTotalVendas que exibe o total de vendas. 
*/

class Venda {
    static totalVendas = 0; 
    
    constructor(produto, valor) {
      this.produto = produto;
      this.valor = valor;
      Venda.totalVendas++; // Incrementa o total de vendas sempre que uma nova venda é registrada
    }
  
    static mostrarTotalVendas() {
      console.log(`Total de Vendas realizadas: ${Venda.totalVendas}`);
    }
  }
  
  // Testando a classe Venda
  const venda1 = new Venda("Notebook", 3500);
  const venda2 = new Venda("Smartphone", 2500);
  const venda3 = new Venda("Fone de Ouvido", 300);
  
  Venda.mostrarTotalVendas(); // Mostra o total de vendas registradas
  