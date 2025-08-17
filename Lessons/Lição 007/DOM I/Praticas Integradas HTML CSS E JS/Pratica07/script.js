const btnInfo = document.getElementById("btnInfo")

btnInfo.addEventListener("click", function(e){
    console.log("Teclas pressionadas:", 
        e.shiftKey ? "Shift " : "", 
        e.ctrlKey ? "Ctrl " : "", 
        e.altKey ? "Alt " : ""
    );

    let botaoPressionado = e.button === 0 ? "Esquerdo" : e.button === 1 ? "Meio" : "Direito";
    console.log("Botão do mouse usado:", botaoPressionado);
})