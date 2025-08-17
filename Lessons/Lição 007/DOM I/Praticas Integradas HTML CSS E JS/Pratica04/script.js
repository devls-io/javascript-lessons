const botao = document.getElementById("btnToggle")

const box = document.getElementById("box")

botao.addEventListener("click", function(){
    box.classList.toggle("azul") // classe CSS
})

