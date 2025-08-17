/* Para concluirmos o módulo de ERROR master devemos aprender sobre operadores
    ?.   Encadeamento opcional

    Permite acessar propriedades de objetos sem quebrar o código se alguma etapa for undefined ou null
*/

const usuario = {
  nome: "Leo",
  endereco: {
    cidade: "São Paulo"
  }
};

console.log(usuario.endereco?.cidade);      // ✅ "São Paulo"
console.log(usuario.telefone?.numero);      // ✅ undefined (sem erro!)
console.log(usuario.telefone.numero);       // ❌ ERRO! telefone é undefined

// "Use ?. para proteger o pai antes de acessar o filho. Se o pai não existe, o código não quebra; se o pai existe, mas o filho não, só dá undefined."

