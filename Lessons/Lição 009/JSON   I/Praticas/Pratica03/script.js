// Testando o uso do localStorage


// 1. Salvando um valor simples
localStorage.setItem("meuNome", "Leonardo")


// 2. Recuperando um valor
const nome = localStorage.getItem("meuNome")
console.log("Nome Salvo:" , nome)

// 3. Removendo um valor

localStorage.removeItem("meuNome")

// 4. Salvando um objeto e convertendo para JSON

const usuario = {nome: 'Leonardo' , idade: 22};
localStorage.setItem('usuarioData', JSON.stringify(usuario))

// 5. Recuperando e convertendo de volta para objeto

const usuarioSalvo = JSON.parse(localStorage.getItem('usuarioData'))

console.log('Objeto salvo:', usuarioSalvo);
console.log('Nome do usuário:', usuarioSalvo.nome); 
console.log('Idade do usuário:', usuarioSalvo.idade); 