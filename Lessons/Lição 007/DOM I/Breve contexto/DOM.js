// Document Object Model

// 1º Acessando elementos

document.getElementById("Id selecionado")

document.getElementsByClassName("Classe selecionada")

document.getElementsByTagName("tag")

document.querySelector("Seletor CSS")

document.querySelectorAll("Seletor")


// 2º Manipulando HTML e CSS pelo DOM

let titulo = document.getElementById("meuTitulo")
titulo.innerText = "Novo Título"

titulo.style.color = "red" 


// 3º Adicionar e Remover Classes

let botao = document.getElementById("meuBotao")

botao.classList.add("destaque")

botao.classList.remove("destaque")

botao.classList.toggle("ativo") 


// 4º Modificando atributos

let imagem = document.getElementById("minhaImagem")

imagem.setAttribute("src", "novaImagem.jpg")
imagem.setAttribute("alt", "Imagem de um gato")

imagem.removeAttribute("alt")

console.log(imagem.getAttribute("src"))

// 5º Criando e inserindo elementos

let novoParagrafo = document.createElement("p")

novoParagrafo.innerText = "Este é um novo parágrafo"

// Para inserir

let container = document.getElementById("conteudo")

container.appendChild(novoParagrafo)
container.removeChild(novoParagrafo)


