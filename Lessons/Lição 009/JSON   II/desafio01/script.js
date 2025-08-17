const jokeForm = document.getElementById("jokeForm");
const searchInput = document.getElementById("searchInput");
const jokeDisplay = document.getElementById("piada");
const translateButton = document.getElementById("traduzirPiada");
const translatedJokeDisplay = document.getElementById("piadaTraduzida");


jokeForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const searchTerm = searchInput.value.trim();

    if (searchTerm === "") {
        alert("Digite um tema para buscar piadas! ex: cat");
        return;
    }

    const apiUrl = `https://icanhazdadjoke.com/search?term=${searchTerm}`;

    fetch(apiUrl, { headers: { "Accept": "application/json" } })
        .then(response => response.json())
        .then(data => {
            if (data.results.length === 0) {
                jokeDisplay.textContent = "Nenhuma piada encontrada";
                translateButton.style.display = "none";
            } else {
                const randomIndex = Math.floor(Math.random() * data.results.length);
                const joke = data.results[randomIndex].joke;

                jokeDisplay.textContent = joke;
                translateButton.style.display = "block";
                translatedJokeDisplay.textContent = ""; 
            }
        })
        .catch(error => console.error("Erro ao buscar a piada: ", error));
});


translateButton.addEventListener("click", () => {
    const joke = jokeDisplay.textContent;
    const apiUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(joke)}&langpair=en|pt`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            translatedJokeDisplay.textContent = data.responseData.translatedText;
        })
        .catch(error => console.error("Erro ao traduzir a piada: ", error));
});


document.getElementById("toggleSuggestions").addEventListener("click", () => {
    const list = document.getElementById("suggestionsList");
    const button = document.getElementById("toggleSuggestions");

    if (list.style.display === "none" || list.style.display === "") {
        list.style.display = "block";
        button.textContent = "Ocultar temas sugeridos";
    } else {
        list.style.display = "none";
        button.textContent = "Ver temas sugeridos";
    }
});

