const paragrafo = document.getElementById("paragrafo")
const titulo = document.getElementById("titulo")
const btnAlterarTexto = document.getElementById("alterarTextoBtn")


function alterarTexto(){
    paragrafo.innerText = "O conteúdo foi alterado ao clicar no botão"
    titulo.innerText = "O titulo foi alterado também!"
}

btnAlterarTexto.addEventListener("click", alterarTexto)

