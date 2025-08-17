let btnTrocarImagem = document.getElementById("btnTrocarImagem")

let imagem = document.getElementById("imagem")

btnTrocarImagem.addEventListener("click", function(){
        imagem.src = "imagem2.jpg"
        imagem.alt = "Imagem alterada"
})


// Mudar o HREF de um link

let btnTrocarLink = document.getElementById("btnTrocarLink")
let linkExemplo = document.getElementById("linkExemplo")

btnTrocarLink.addEventListener("click", function(){
    linkExemplo.href = "https://www.pexels.com/pt-br/foto/arvores-verdes-sob-o-ceu-azul-e-laranja-durante-o-por-do-sol-1107717/"

    linkExemplo.innerText = "Visite o Novo Exemplo"
})


// Trocar a classe do nosso botão

let btnTrocarClasse = document.getElementById("btnTrocarClasse")

btnTrocarClasse.addEventListener("click", function(){
        btnTrocarClasse.classList.add("novaClasse")
        btnTrocarClasse.classList.remove("classeAntiga")
})