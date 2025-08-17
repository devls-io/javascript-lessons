const lista = document.getElementById("listaTarefas") // ul
const form = document.getElementById("formTarefa")   // form
const botaoAdicionar = document.getElementById("adicionarBtn")  // btn
const botaoOrdenar = document.getElementById("ordenarTarefas") // btn

const inputTarefa = document.getElementById("tarefaInput") // input

const botaoLimparLista = document.getElementById("limparLista")

inputTarefa.focus()

class Tarefa{
    constructor(tarefa){
        this.tarefa = tarefa
        this.estado = false
        
    }
}

class ListaTarefas{
    constructor(){
        this.listaTarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
    }

    adicionarTarefa(tarefa){
        this.listaTarefas.push(tarefa)
        this.atualizarLista()
        this.salvarNoLocalStorage();
    }

    ordenarPorNome(){
        this.listaTarefas.sort((a,b)=> a.tarefa.localeCompare(b.tarefa))
        this.atualizarLista()
        this.salvarNoLocalStorage();
    }

    // Adicionar Modal Futuramente para exibir uma mensagem 
    limparLista(){
        this.listaTarefas = []
        this.salvarNoLocalStorage()
        this.atualizarLista()
    }

    atualizarLista(){
        lista.innerHTML = ""

        if(this.listaTarefas.length === 0){
            botaoLimparLista.style.display = "none"
            botaoOrdenar.style.display = "none"
        } else{
            botaoLimparLista.style.display = "inline-block"
            botaoOrdenar.style.display = "inline-block"
        }

        this.listaTarefas.forEach((item, index)=> {
            const li = document.createElement("li")
            li.innerHTML = `<span class="tarefa-numero">Tarefa ${index+1}:</span> <span class="tarefa-texto">${item.tarefa}</span>`;


            const botaoRemover = document.createElement("button")
            botaoRemover.textContent = "X"
            botaoRemover.classList.add("remover-btn")
            botaoRemover.addEventListener("click", ()=> {
                this.listaTarefas.splice(index, 1)
                li.remove()
                this.atualizarLista()
                this.salvarNoLocalStorage();
            })

            li.appendChild(botaoRemover)

            const botaoConcluida = document.createElement("button")


            botaoConcluida.textContent = "✔"
            botaoConcluida.classList.add("concluida-btn")

            // Mexer aqui
            botaoConcluida.addEventListener("click", ()=> {
                item.estado = !item.estado
                this.salvarNoLocalStorage()

                if(item.estado === true){
                    li.classList.add("concluida")
                    botaoRemover.style.display = "none"
                } else{
                    li.classList.remove("concluida")
                    botaoRemover.style.display = "inline-block"
                }

            
            })

            // Aqui checkEstate

             if(item.estado === true){
                    li.classList.add("concluida")
                    botaoRemover.style.display = "none"
                } else{
                    li.classList.remove("concluida")
                    botaoRemover.style.display = "inline-block"
            }


            li.appendChild(botaoConcluida)
            lista.appendChild(li)

        })


    }

     salvarNoLocalStorage() {
        localStorage.setItem("tarefas", JSON.stringify(this.listaTarefas));
        
    }
}

const novaListaTarefas = new ListaTarefas()

novaListaTarefas.atualizarLista()

form.addEventListener("submit", (e)=> {
    e.preventDefault()

    const nomeTarefa = inputTarefa.value.trim()

    if(nomeTarefa.length !== 0 && typeof nomeTarefa === "string"){
        const novaTarefa = new Tarefa(nomeTarefa)

        novaListaTarefas.adicionarTarefa(novaTarefa)
        form.reset()
        inputTarefa.focus()
        
        

    } else{
        alert("Por favor, insira uma tarefa válida")
    }

    
    
})

botaoOrdenar.addEventListener("click", ()=> { 
    novaListaTarefas.ordenarPorNome()
    
    
})

botaoLimparLista.addEventListener("click", ()=> {
    novaListaTarefas.limparLista()
})
