const botoes = document.querySelectorAll(".botao") // retorna uma nodeList
const resultado = document.getElementById("resultado")

botoes.forEach(botao=> {
    botao.addEventListener("click", function(){
        const valor = botao.getAttribute("data-value")
        resultado.textContent = `Você escolheu: ${valor}`
    })
})

