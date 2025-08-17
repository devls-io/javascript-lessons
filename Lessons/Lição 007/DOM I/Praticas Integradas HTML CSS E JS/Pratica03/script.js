const btnAdicionarElemento = document.getElementById("btnAdicionarElemento")
const container = document.getElementById("container")

btnAdicionarElemento.addEventListener("click", function(){

    // Criando um novo elemento
    const novoParagrafo = document.createElement("p")

    // Adicionando
    novoParagrafo.textContent = "Este é um parágrafo criado dinamicamente!"

    novoParagrafo.innerHTML += "<strong> Texto em negrito! </strong>"

    

    container.appendChild(novoParagrafo)
})