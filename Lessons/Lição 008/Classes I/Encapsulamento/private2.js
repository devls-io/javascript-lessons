class ContaBancaria {
    #saldo;  // Atributo privado
    #validarValor(valor) {  // Método privado
      return valor > 0;  
    }
  
    constructor(saldoInicial) {
      this.#saldo = saldoInicial;
    }
  
   
    depositar(valor) {
      if (this.#validarValor(valor)) {  
        this.#saldo += valor;
        console.log(`Deposito de R$${valor} realizado.`);
      } else {
        console.log("O valor do depósito deve ser positivo!");
      }
    }
  
    
    consultarSaldo() {
      console.log(`Saldo atual: R$${this.#saldo}`);
    }
  }
  
  const conta = new ContaBancaria(1000);
  
  // Testando o depósito
  conta.depositar(500);  
  conta.consultarSaldo();  
  
  //console.log(conta.#validarValor(100));  // Erro: Private method 
  