class Stopwatch{

    constructor(displayMinutesSeconds, displayMilliseconds, startButton, resetButton){
        this.minutes = 0;
        this.seconds = 0;
        this.milliseconds = 0;
        this.interval = null // setInterval
        this.active = false

        this.displayMinutesSeconds = displayMinutesSeconds
        this.displayMilliseconds = displayMilliseconds
        this.startButton = startButton
        this.resetButton = resetButton

        this.loadSavedTime(); // localStorage
        this.addEventListeners(); // events
    }

    updateDisplay(){
        this.displayMinutesSeconds.textContent = `${String(this.minutes).padStart(2, "0")}:${String(this.seconds).padStart(2,"0")}`

        this.displayMilliseconds.textContent = String(this.milliseconds).padStart(2,"0");
    }

    start(){
        if(!this.active){
            this.active = true
            this.startButton.textContent = "⏸️";
            this.resetButton.style.display = "block"

            // classe de animação no container
            document.querySelector(".container").classList.toggle("animated", true)

            this.interval = setInterval(()=> {
                this.milliseconds++;
                if(this.milliseconds >=100){
                    this.milliseconds = 0
                    this.seconds++
                }
                if(this.seconds>= 60){
                    this.seconds = 0;
                    this.minutes++
                }

                this.updateDisplay()
            }, 10);

        } else{
            this.pause()
        }
    }

    pause(){
        if(this.active){
            this.active = false
            this.startButton.textContent = "▶️";

            document.querySelector('.container').classList.toggle('animated', false);

            clearInterval(this.interval) // para o setInterval


            localStorage.setItem("stopwatchTime", JSON.stringify({minutes: this.minutes, seconds: this.seconds, milliseconds: this.milliseconds}))
        }
    }

    reset(){
        clearInterval(this.interval)
        this.active = false
        this.minutes = 0
        this.seconds = 0
        this.milliseconds = 0
        this.updateDisplay()
        this.startButton.textContent = "▶️";
        this.resetButton.style.display = "none"

        localStorage.removeItem("stopwatchTime")
    }

    loadSavedTime(){
        const savedTime = JSON.parse(localStorage.getItem("stopwatchTime"))

        if(savedTime){
            this.minutes = savedTime.minutes
            this.seconds = savedTime.seconds
            this.milliseconds = savedTime.milliseconds
            this.updateDisplay()
        }
    }

    addEventListeners(){
        this.startButton.addEventListener("click", ()=> this.start())
        this.resetButton.addEventListener("click", ()=> this.reset())
    }
}

// Responsável por pegar os elementos DOM e criar nosso Cronometro
class App {
    constructor() {
        const minutesSecondsEl = document.getElementById("minutes-seconds");
        const millisecondsEl = document.getElementById("milliseconds");
        const startButton = document.getElementById("startBtn");
        const resetButton = document.getElementById("resetBtn");

        // Criando a instância do cronômetro
        this.stopwatch = new Stopwatch(minutesSecondsEl, millisecondsEl, startButton, resetButton);
    }
}

// Criando a instância do App
const app = new App();

window.addEventListener("beforeunload", () => localStorage.removeItem("stopwatchTime"));


