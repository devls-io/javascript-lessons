const circulo = document.getElementById("circulo")
const botaoCopiar = document.getElementById("copyBtn")

// Gerar RGB
function gerarCorAleatoria(){
    const r = Math.floor(Math.random() * 256)
    const g = Math.floor(Math.random() * 256)
    const b = Math.floor(Math.random() * 256)

    return `rgb(${r}, ${g}, ${b})`
}

function changeColor(){
    const newColor = gerarCorAleatoria()
    circulo.style.backgroundColor = newColor
    circulo.innerText = newColor
}

// Evento para mudar a cor quando o círculo for clicado

circulo.addEventListener("click", changeColor)

// Copiar o código para área de transferencia

function copyColor() {
    navigator.clipboard.writeText(circulo.innerText)
        .then(() => {
            alert("Cor copiada: " + circulo.innerText);
        })
        .catch(err => {
            alert("Erro ao copiar: " + err);
        });
}





copyBtn.addEventListener("click", copyColor);