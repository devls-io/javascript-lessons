const tarefaInput = document.getElementById("tarefaInput")
const adicionarBtn = document.getElementById("adicionarBtn")
const listaTarefas = document.getElementById("listaTarefas")

// Agora Tarefas é array de objetos { texto: string, concluida: boolean }
let Tarefas = JSON.parse(localStorage.getItem('tarefas')) || []

if(Tarefas.length !== 0){
    adicionarTarefa()
}

function criarTarefa(){
    const texto = tarefaInput.value.trim()

    if(texto.length > 0){
        Tarefas.push({
            texto: texto,
            concluida: false
        })
        saveLocalStorage()
        tarefaInput.value = "" // limpa o input
        adicionarTarefa()
    } else{
        alert("Por favor, insira uma tarefa")
    }
}

function saveLocalStorage(){
    localStorage.setItem('tarefas', JSON.stringify(Tarefas))
}

function adicionarTarefa(){
    listaTarefas.innerHTML = ""

    Tarefas.forEach((item, index) => {
        const li = document.createElement("li")

    if(item.concluida){
        li.classList.add("concluida")
    } else {
        li.classList.remove("concluida")
    }

        li.innerHTML = `<span class="tarefa-texto">Tarefa ${index + 1} - ${item.texto}</span>`

        const removerTarefa = document.createElement("button")
        removerTarefa.classList.add("remover-btn")
        removerTarefa.textContent = "X"
        removerTarefa.style.display = item.concluida ? "none" : "inline-block" // esconde botão se concluída

        removerTarefa.addEventListener("click", function(){
            Tarefas.splice(index, 1)
            saveLocalStorage()
            adicionarTarefa()
        })

        const marcarConcluida = document.createElement("button")
        marcarConcluida.classList.add("concluida-btn")
        marcarConcluida.textContent = "✔"

        marcarConcluida.addEventListener("click", function(){
            item.concluida = !item.concluida
            saveLocalStorage()
            adicionarTarefa()
        })

        li.appendChild(removerTarefa)
        li.appendChild(marcarConcluida)

        listaTarefas.appendChild(li)
    })
}

adicionarBtn.addEventListener("click", (e)=> {
    e.preventDefault()
    criarTarefa()
})

tarefaInput.addEventListener("keydown", function(event) {
    if(event.key === "Enter"){
        event.preventDefault()
        criarTarefa()
    }
})
