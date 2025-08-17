const stopwatch = document.getElementById("stopwatch")

const startButton = document.getElementById("startBtn")

const resetButton = document.getElementById("resetBtn")

let interval;
let stopwatchActive = false
let minutes = 0
let seconds = 0
let milliseconds = 0

function updateDisplay(){
    document.getElementById('minutes-seconds').textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    
    document.getElementById('milliseconds').textContent = String(milliseconds).padStart(2, "0");


}

function start(){
if(!stopwatchActive){
    stopwatchActive = true
    startButton.textContent = "⏸️"
    resetButton.style.display = "block"

    interval = setInterval(()=>{
        milliseconds++ // Incrementa 1 milissegundo a cada vez

        if (milliseconds >= 100){
            milliseconds = 0
            seconds++
        }

        if(seconds >= 60){
            seconds = 0;
            minutes++
        }

        updateDisplay()
    }, 10);
} else{
    pause()
}


}

function pause(){
    if(stopwatchActive){
        stopwatchActive = false
        startButton.textContent = "▶️"
        clearInterval(interval)

        // localStorage

        localStorage.setItem("stopwatchTime", JSON.stringify({minutes, seconds, milliseconds}))
        // Essa função converte um objeto JavaScript em uma string JSON
    }
}

function reset(){
    clearInterval(interval) // Parar o Cronometro
    stopwatchActive = false
    minutes = 0
    seconds = 0
    milliseconds = 0

    updateDisplay()
    startButton.textContent = "▶️"
    resetButton.style.display = "none"

    // Limpar o tempo salvo no localStorage
    localStorage.removeItem("stopwatchTime");
}

// Adicionando os eventos aos botões
startButton.addEventListener("click", start);
resetButton.addEventListener("click", reset);

function loadSavedTime(){
    const savedTime = JSON.parse(localStorage.getItem("stopwatchTime"))
    // Essa função converte uma string JSON de volta para um objeto JavaScript.

    if(savedTime){
        minutes = savedTime.minutes
        seconds = savedTime.seconds
        milliseconds = savedTime.milliseconds
        updateDisplay()
    }
}

// Carregar o tempo salvo quando a página for carregada
window.addEventListener("load", loadSavedTime);


window.addEventListener("beforeunload", function(){
    localStorage.removeItem("stopwatchTime")
})