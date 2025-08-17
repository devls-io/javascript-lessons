const display = document.getElementById("timer-display");
const inputs = [
    document.getElementById("horas"), 
    document.getElementById("minutos"),
    document.getElementById("segundos")
];
const iniciarBtn = document.getElementById("iniciarBtn");
const resetBtn = document.getElementById("resetBtn");

// Class timer

class Timer{
    constructor(display, inputs, startBtn, resetBtn, alarmSound){
        this.display = display
        this.inputs = inputs
        this.startBtn = startBtn
        this.resetBtn = resetBtn
        this.alarmSound = new Audio(alarmSound)
        this.alarmSound.volume = 0.1

        this.interval = null
        this.remainingTime = 0
        this.isActive = false

        this.startBtn.addEventListener("click", ()=> {
            this.toggle()
        })

        this.resetBtn.addEventListener("click", () => this.reset())
    }

    // Pegar o tempo
    getTimeFromInput(){
        let total = 0;
        total += (parseInt(this.inputs[0].value) || 0) * 3600 // h
        total += (parseInt(this.inputs[1].value || 0)) * 60 // m
        total += (parseInt(this.inputs[2].value || 0)) // s

        return total // segundos totais
    }

    updateDisplay(){
        let h = Math.floor(this.remainingTime / 3600);
        let m = Math.floor((this.remainingTime % 3600) / 60);
        let s = this.remainingTime % 60

        this.display.textContent = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
    }
 
    toggle(){
        if(this.isActive){
            this.pause();
        } else if(this.remainingTime > 0){
            this.resume()
        } else{
            this.start()
        }
    }

    start(){
        this.remainingTime = this.getTimeFromInput() // total Segundos

        if(this.remainingTime <=0){
            modal.open("Por favor, insira um tempo válido")
            return
        }

        this.resetBtn.style.display = "block"
        this.disableInputs(true);
        this.interval = setInterval(()=> this.countdown(), 1000)
        this.isActive = true
        this.startBtn.textContent = "Pausar"
        this.updateDisplay();
    }

    pause(){
        clearInterval(this.interval);
        this.isActive = false
        this.startBtn.textContent = "Retomar"
    }

    resume(){
        this.interval = setInterval(()=> this.countdown(), 1000);
        this.isActive = true
        this.startBtn.textContent = "Pausar"
    }

    countdown(){
        if(this.remainingTime <=0){
            clearInterval(this.interval);
            this.alarmSound.play()
            modal.open("Tempo Esgotado!")
            this.reset()
            return
        }

        this.remainingTime--;
        this.updateDisplay()
    }

    reset(){
        clearInterval(this.interval)
        this.remainingTime = 0
        this.isActive = false
        this.updateDisplay()

        this.inputs.forEach(input=> input.value = "")
        this.disableInputs(false);
        this.startBtn.textContent = "Iniciar"
        this.resetBtn.style.display = "none"
    }

    disableInputs(state){
        this.inputs.forEach(input=> input.disabled = state)
    }

}

class Modal{
    constructor(){
        this.modal = document.getElementById("modal")
        this.modalMessage = document.getElementById("modal-message")
        this.btnClose = document.getElementById("fecharModal")

        this.btnClose.addEventListener("click", ()=> this.close());
        window.addEventListener("click", (event)=> {
            if(event.target === this.modal){
                this.close()
            }
        })
    }

    open(message){
        this.modal.style.display = "flex"
        this.modalMessage.textContent = message
    }

    close(){
        this.modal.style.display = "none"
    }

}

const modal = new Modal()

const timer = new Timer(display, inputs, iniciarBtn, resetBtn, "musica-alarme.mp3")
