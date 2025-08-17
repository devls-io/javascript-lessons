const form = document.getElementById("formTelefone")
const inputTelefone = document.getElementById("telefone")
const inputNome = document.getElementById("nome")
const botaoAdicionar = document.getElementById("botaoAdicionar")
const mensagem = document.getElementById("mensagem")
const listaContatos = document.getElementById("listaContatos")


let contatos = []

// Regex do telefone

const regexTelefone = /^\(\d{2}\)\s\d{5}-\d{4}$/;
const regexNome = /^[a-zA-ZáàãâäéèêëíìîïóòôöúùûüçÇ ]+$/;

function adicionarContato(){
    


    const telefone = inputTelefone.value.trim()
    const nome = inputNome.value.trim()
    

    
    if(nome.length > 0 && regexTelefone.test(telefone) && regexNome.test(nome)){
        contatos.push({nome, telefone})
        form.reset()
        atualizarLista()

        // Mensagem de sucesso

        mensagem.textContent = "Contato adicionado com Sucesso!"
        mensagem.classList.remove('erro')
        mensagem.classList.add('sucesso')
    } else{
        mensagem.textContent = "Por favor, preencha os campos corretamente"
        mensagem.classList.remove('sucesso')
        mensagem.classList.add('erro')
    }
    
    mensagem.style.opacity = 1;
    setTimeout(() => {
        mensagem.style.opacity = 0  // Faz a mensagem desaparecer com transição suave
    }, 3000);
}

function atualizarLista(){
    listaContatos.innerHTML = ""

    contatos.forEach((pessoa, index)=> {
        const li = document.createElement("li")

        li.innerHTML = `<p class="spanTexto">Celular: <strong>${pessoa.telefone}</strong><br>Nome: <strong>${pessoa.nome}</strong></p>`

        const spanRemover = document.createElement("span")
        spanRemover.textContent = "Remover"
        spanRemover.classList.add("removerContato")

        spanRemover.addEventListener("click", function(){
            contatos.splice(index, 1)
            li.remove()
            inputTelefone.focus()

           
            mensagem.textContent = `Contato ${pessoa.nome} excluído com sucesso`
            
            
            mensagem.classList.remove('erro')
            mensagem.classList.add('sucesso')

           // Opacidade Da mensagem
            mensagem.style.opacity = 1

            
            setTimeout(() => {
                mensagem.style.opacity = 0   
            }, 3000);
        })

        li.appendChild(spanRemover)
        listaContatos.appendChild(li)
    })
}


botaoAdicionar.addEventListener("click", function(e){
    e.preventDefault()
    adicionarContato()
})