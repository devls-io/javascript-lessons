let inputTexto = document.getElementById("inputTexto")

let Contador = document.getElementById("contador")

inputTexto.addEventListener("input", ()=> {
    console.log("O usuário digitou:", inputTexto.value)
    const tamanhoAtual = inputTexto.value.length
    Contador.textContent = `Caracteres: ${tamanhoAtual} / 30`

    if(tamanhoAtual >20){
        Contador.style.color = "red"
    } else{
        Contador.style.color = "black"
    }

    if(tamanhoAtual > 30){
        inputTexto.value = inputTexto.value.slice(0,30)
        tamanhoAtual = 30
    }
})

