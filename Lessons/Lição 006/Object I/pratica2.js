/* Pratica 02
Crie um objeto carro com as propriedades: marca, modelo e ano. Adicione um método que exibe uma frase com essas informações.
*/

let carro = {
    marca: "Ford",
    modelo: "Mustang",
    ano: 2020,

    mostrarInfo: function(){
        return `Marca: ${this.marca}\nModelo: ${this.modelo}\nAno: ${this.ano}`
    }
}

console.log(carro.mostrarInfo())