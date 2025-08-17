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
  




document.getElementById("form").addEventListener("submit", (e)=> {
    e.preventDefault();
    const racaSelecionada = document.getElementById("selectRaca").value
    buscarInfoRaca(racaSelecionada)
})

document.getElementById("btnAleatorio").addEventListener("click", ()=> {
    const indexAleatorio = Math.floor(Math.random() * validDogBreeds.length)
    const racaAleatoria = validDogBreeds[indexAleatorio]
    buscarInfoRaca(racaAleatoria)
})

function buscarInfoRaca(raca){
    const resultado = document.getElementById("resultado");
    resultado.innerText = "Buscando informações...";
    const url = `https://api.api-ninjas.com/v1/dogs?name=${encodeURIComponent(raca)}`;

    fetch(url, {
        method: "GET",
        headers: {
            'X-Api-Key': 'YOUR_API_KEY'
        }
    })
    .then(res=> res.json())
    .then(data=> {
        const dog = data[0]

        resultado.innerHTML = `
        <h2>${dog.name}</h2>
        <img src="${dog.image_link}" alt="Imagem do ${dog.name}" width="300"/>
        <p>Expectativa de vida: ${dog.min_life_expectancy} – ${dog.max_life_expectancy} anos</p>
        <p>Nível de energia: ${interpretarNivel(dog.energy)}</p>
        <p>Facilidade de treino: ${interpretarNivel(dog.trainability)}</p>
        <p>Bom com crianças: ${interpretarNivel(dog.good_with_children)}</p>
        `;
      })
      .catch(err=> {
        console.error(err);
        resultado.innerText = "Erro na busca"
      })
}

function interpretarNivel(nivel) {
    if (nivel >= 4) return "Alto";
    if (nivel === 3) return "Médio";
    return "Baixo";
  }



  
