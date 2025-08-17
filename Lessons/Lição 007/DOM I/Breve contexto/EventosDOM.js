// Forma mais atualizada


let botao = document.getElementById("meuBotao")

botao.addEventListener("click", function(){
        alert("Botão clicado!")
})

/*
📌 Aqui estão alguns eventos muito usados:

Evento	          Quando acontece?
click	          Quando o usuário clica em um elemento
mouseover	      Quando o mouse passa por cima
mouseout	      Quando o mouse sai de um elemento
keydown	          Quando uma tecla é pressionada
keyup	          Quando a tecla é solta
input	          Quando o usuário digita em um campo de texto


*/



// O Parâmetro (e) Nos Eventos

// Dentro de uma função de evento, podemos acesasr um parâmetro especial, chamado de event ou apenas de  e


document.getElementById("botao").addEventListener("click", function(e){
    console.log("Elemento cliucado:", e.target);
})

//target mostra qual elemento foi clicado!