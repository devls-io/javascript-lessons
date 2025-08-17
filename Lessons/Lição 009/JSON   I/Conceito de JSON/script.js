// Usando fetch para acessar o arquivo JSON
fetch('arquivo.json')  // Caminho para o arquivo JSON
  .then(response => response.json()) // Converte a resposta para JSON
  .then(data => {
    // Exibe os dados no console
    console.log(data.nome); // Saída: Leonardo
    console.log(data.idade); // Saída: 22
    console.log(data.habilidades); // Saída: ["JavaScript", "HTML", "CSS"]
    
    // Exibe os dados na página
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `
      <p>Nome: ${data.nome}</p>
      <p>Idade: ${data.idade}</p>
      <p>Habilidades: ${data.habilidades.join(', ')}</p>
    `;
  })

  
  .catch(error => console.error('Erro ao carregar arquivo JSON:', error));

  