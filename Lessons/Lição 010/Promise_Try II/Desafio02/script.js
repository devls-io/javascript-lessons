const validDogBreeds = [
    "Affenpinscher",
    "Airedale Terrier",
    "Golden Retriever",
    "Labrador Retriever",
    "Poodle (Miniature)",
    "Beagle",
    "Chihuahua",
    "Rottweiler",
    "Boxer",
    "Dachshund",
    "Shih Tzu",
    "Border Collie",
    "Cocker Spaniel",
    "Doberman Pinscher",
    "German Shepherd Dog",
    "French Bulldog",
    "Maltese",
    "Australian Shepherd",
    "Bull Terrier",
    "Great Dane",
    "Siberian Husky"
  ];

  const container = document.getElementById("resultado");
  
  function getStars(nivel) {
    if (typeof nivel !== 'number' || nivel < 1) return "";
    return '⭐'.repeat(nivel);
  }
  
  function renderDogCard(dog) {
    
    container.innerHTML = "";
    const h2 = document.createElement('h2');
    h2.textContent = dog.name;
  
    const img = document.createElement("img");
    img.src = dog.image_link;
    img.alt = dog.name;
  
    const expectancyP = document.createElement('p');
    expectancyP.textContent = `Expectativa de vida: ${dog.min_life_expectancy} - ${dog.max_life_expectancy} anos`;
  
    const trainabilityP = document.createElement('p');
    trainabilityP.textContent = 'Nível de Treinamento: ' + getStars(dog.trainability);
  
    const energyP = document.createElement('p');
    energyP.textContent = 'Energia: ' + getStars(dog.energy);
  
    const childFriendlyP = document.createElement('p');
    childFriendlyP.textContent = 'Bom com crianças: ' + getStars(dog.good_with_children);
  
    container.append(h2, img, expectancyP, trainabilityP, energyP, childFriendlyP);
  }



  const form = document.getElementById("form");
  
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    container.style.display = "block"
    container.innerHTML = `Buscando... <span class="spinner"></span>`;
  
    const racaSelecionada = document.getElementById("selectRaca").value;
    const apiKey = `YOUR_API_KEY`;
    const url = `https://api.api-ninjas.com/v1/dogs?name=${encodeURIComponent(racaSelecionada)}`;
  
    try {
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'X-Api-Key': apiKey
    }
  });

  if (!response.ok) {
    throw new Error(`Erro na requisição: ${response.status} ${response.statusText}`);
  }

  const data = await response.json(); // se falhar, será capturado pelo catch abaixo

  renderDogCard(data[0]);

} catch (error) {
  // Aqui podemos refinar o tipo de erro com base na mensagem
  console.error("Erro ao buscar dados da API:", error.message);

  if (error.message.includes("Unexpected") || error.message.includes("JSON")) {
    alert("Erro ao processar os dados recebidos. A resposta da API está em formato inválido.");
  } else {
    alert("Ops! Não foi possível carregar os dados no momento. Tente novamente mais tarde.");
  }
}


  });
  