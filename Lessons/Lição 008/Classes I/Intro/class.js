// Entendendo Classes

class Carro {
    constructor(marca, modelo) { // inicializar os atributos
      this.marca = marca;
      this.modelo = modelo;
    }
  
    ligar() {
      console.log(`${this.marca} ${this.modelo} está ligado!`);
    }
  }


// Criando Instâncias

const carro1 = new Carro("Toyota", "Corolla")
const carro2 = new Carro("Honda", "Civic")


carro1.ligar();
carro2.ligar();


