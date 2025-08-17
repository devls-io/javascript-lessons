// Pratica com Herança, Métodos estáticos e Polimorfismo

class Produto{
    static catalogo = []

    #nome;
    #lote;
    #validade;
    #preco;

    constructor(nome,lote,validade,preco){
        if(!nome && typeof nome !== "string" && !preco && preco <= 0 && typeof preco !== "number" && !validade && !lote){
            throw new Error("Dados inválidos, tente novamente")
        }

        this.#nome = nome
        this.#lote = lote
        this.#validade = validade
        this.#preco = preco

        Produto.catalogo.push(this)
    }

    get nome(){
        return this.#nome
    }

    get lote(){
        return this.#lote
    }

    get validade(){
        return this.#validade
    }

    get preco(){
        return this.#preco
    }

    set preco(valor) {
        if (valor <= 0) throw new Error("Preço deve ser maior que zero");
        this.#preco = valor;
        console.log(`Preço de ${this.#nome} aumentado para R$: ${valor.toFixed(2)}`)
      }



    static aumentarPreco(valor, tipo = null){
        const catalogo = tipo ? tipo.catalogo: Produto.catalogo

        catalogo.forEach((produto)=> {
            produto.preco += produto.preco * (valor/100)
        });

        console.log(`\n💰 Preço de ${tipo ? tipo.name : "todos os produtos"} aumentados em ${valor}%`);
    }




    static listarTodosProdutos(){
        console.log("\n📦 Catálogo Geral:");
        Produto.catalogo.forEach(produto=> {
            console.log(`🔹 ${produto.nome} | 💲${produto.preco.toFixed(2)} | 🏷️ Tipo: ${produto.constructor.name}`)
        })
    }
}


class Fruta extends Produto{
    static catalogo = [] 

    #tipo;

    constructor(nome, lote, validade, preco, tipo){
        if(typeof tipo !== "string" || !tipo){throw new Error("Tipo inválido, deve ser uma string")} 
        super(nome,lote,validade,preco)

        this.#tipo = tipo
        Fruta.catalogo.push(this)
    }

    get tipo(){
        return this.#tipo;
    }

    static listarProdutos(){
        console.log("\n🍎 Lista de Frutas:");
        Fruta.catalogo.forEach(fruta=> {
            console.log(`🔸 ${fruta.nome} | 💲${fruta.preco.toFixed(2)} | 🏷️ Tipo: ${fruta.tipo}`)
        })
    }

    

}

class Grao extends Produto {
    static catalogo = []; 

    #tipo;
  
    constructor(nome, lote, validade, preco, tipo) {
      super(nome, lote, validade, preco);
      this.#tipo = tipo;
  
      Grao.catalogo.push(this); 
    }

    get tipo(){
        return this.#tipo;
    }
  
    static listarProdutos() {
      console.log("\n🌾 Lista de Grãos:");
      Grao.catalogo.forEach(grao => {
        console.log(`🔹 ${grao.nome} | 💲${grao.preco.toFixed(2)} | 🏷️ Tipo: ${grao.tipo}`);
      });
    }

    
  }
  // Frutas
  const fruta1 = new Fruta('Banana', 'Lote03', '2025-08-15', 3.50, 'Nanica');
  const fruta2 = new Fruta('Maçã', 'Lote05', '2025-10-10', 4.00, 'Fuji');
  const fruta3 = new Fruta('Laranja', 'Lote06', '2025-07-01', 2.80, 'Pera');
  
  // Criando Grãos
  const grao1 = new Grao('Arroz', 'Lote04', '2026-02-20', 9.00, 'Integral');
  const grao2 = new Grao('Feijão', 'Lote07', '2026-03-15', 6.50, 'Carioca');
  const grao3 = new Grao('Milho', 'Lote08', '2026-01-05', 5.00, 'Amarelo');

// Exibindo produtos criados
Fruta.listarProdutos();
Grao.listarProdutos();
Produto.listarTodosProdutos();


// Aumentando todos os produtos
console.log("-----------------------------------------")
Produto.aumentarPreco(10)
console.log("-----------------------------------------")

// Inflação subiu o preço do Arroz

grao1.preco = 20.00
console.log("-----------------------------------------")

Produto.listarTodosProdutos();
console.log("-----------------------------------------")
Grao.listarProdutos();

// Aumentou as frutas DENOVO
console.log("-----------------------------------------")
Produto.aumentarPreco(50, Fruta)

Fruta.listarProdutos()