const timerDisplay = document.getElementById("timer-display")

const horas = document.getElementById("horas")
const minutos = document.getElementById("minutos")
const segundos = document.getElementById("segundos")
const resetBtn = document.getElementById("resetBtn")

const iniciarTimer = document.getElementById("iniciarBtn")

const somAlerta = new Audio("musica-alarme.mp3")

let intervalo;
let tempoRestante;
let temporizadorAtivo = false;

function iniciar(){
    let h = parseInt(horas.value) || 0
    let m = parseInt(minutos.value) || 0
    let s = parseInt(segundos.value) || 0

    // calcular o tempo total em segundos

    tempoRestante = h * 3600 + m * 60 + s

    if(tempoRestante <= 0){
        abrirModal("Por favor, insira um tempo válido")
        return
    }

    // Armazenar o tempo restante no localStorage
    localStorage.setItem("tempoRestante", tempoRestante)
    atualizarDisplay();

    resetBtn.style.display = "block"

    if(!temporizadorAtivo){
        intervalo = setInterval(contarTempo, 1000)
        temporizadorAtivo = true;
        iniciarTimer.textContent = "Pausar"

        // Desabilitar os campos
        horas.disabled = true;
        minutos.disabled = true;
        segundos.disabled = true;
    }

        horas.value = "hrs";
        minutos.value = "min";
        segundos.value = "seg";
    
}

function pausar(){
    clearInterval(intervalo)
    temporizadorAtivo = false
    iniciarTimer.textContent = "Retomar"
}

function retomar(){
    
    intervalo = setInterval(contarTempo, 1000)
    temporizadorAtivo = true
    iniciarTimer.textContent = "Pausar"
}





// Atualizar Display

function atualizarDisplay(){
    let h = Math.floor(tempoRestante / 3600)
    let m = Math.floor((tempoRestante % 3600) / 60);
    let s = tempoRestante % 60;

    // Se h = 1, então String(h).padStart(2, "0") vai resultar em "01".
    timerDisplay.textContent = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

// Contar o tempo a cada segundo

function contarTempo(){
    
   
    if(tempoRestante <= 0){
        clearInterval(intervalo)
        intervalo = null
        temporizadorAtivo = false
        
        // Reproduzir o som
        somAlerta.play();

        abrirModal("Tempo Esgotado!")
      
        horas.disabled = false;
        minutos.disabled = false;
        segundos.disabled = false;

        resetBtn.style.display = "none"
        iniciarTimer.textContent = "Iniciar"



        // Reset
        atualizarDisplay()
        return
    }

    tempoRestante--; // deve ser decrementado dps do if
    atualizarDisplay()

  
       
    
    
}

function resetarTimer(){
    clearInterval(intervalo)
    intervalo = null

    // Resetar o tempo
    tempoRestante = 0;
    horas.value = "hrs";
    minutos.value = "min";
    segundos.value = "seg";

    // Atualizar display
    atualizarDisplay();

    // Esconder o botão "Resetar Timer" novamente
    resetBtn.style.display = "none";

    // Alterar o botão "Iniciar" de volta para o estado inicial
    iniciarTimer.textContent = "Iniciar";
    temporizadorAtivo = false

    horas.disabled = false;
    minutos.disabled = false;
    segundos.disabled = false;
}

iniciarTimer.addEventListener("click", function(){
    if(temporizadorAtivo){
        pausar()
    } else if(tempoRestante > 0){
        retomar()
    } else{
        iniciar()
    }
})


resetBtn.addEventListener("click", resetarTimer);

// Modal

const modal = document.getElementById("modal")
const btnFechar = document.getElementById("fecharModal")

function abrirModal(mensagem){
    const modalMessage = document.getElementById("modal-message")
    modalMessage.textContent = mensagem
    modal.style.display = "flex"

}

btnFechar.addEventListener("click", ()=> {
    modal.style.display = "none"
})

window.addEventListener("click", (event)=>{
    if(event.target === modal){
        modal.style.display = "none"
    }
})