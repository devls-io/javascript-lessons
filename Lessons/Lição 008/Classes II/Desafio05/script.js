class PasswordGenerator{
    constructor(){
        this.characteres = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*-_,.~";
    }

    generate(length){
        if(!length || isNaN(length) || length < 1 || length > 50){
            throw new Error("Por favor, insira um número valido para o tamanho da senha. -- max: 50")
        }

        let password = ""

        for(let i = 0; i < length; i++){
            const randomIndex = Math.floor(Math.random() * this.characteres.length)
            password += this.characteres[randomIndex]
        }

        return password
            
    }
}

class ClipboardManager{
    static copyToCLipboard(text){
        return navigator.clipboard.writeText(text)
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


class App{
    constructor(){
        this.passwordGenerator = new PasswordGenerator();
        this.modal = new Modal()

        this.inputLength = document.getElementById("tamanho")
        this.passwordDisplay = document.getElementById("senhaGerada")
        this.btnGenerate = document.getElementById("gerarSenhaBtn")
        this.btnCopy = document.getElementById("copiarSenhaBtn")


        this.btnGenerate.addEventListener("click", ()=> this.generatePassword())
        this.btnCopy.addEventListener("click", ()=> this.copyPassword())
    }

    generatePassword(){
        try{
            const length = parseInt(this.inputLength.value.trim(), 10); // string para decimal b10
            const password = this.passwordGenerator.generate(length) // criada

            this.passwordDisplay.textContent = password
            this.inputLength.value = ""
            this.btnCopy.style.display = "block"
            this.modal.open("Senha gerada com sucesso!")
        } catch(error){
            this.modal.open(error.message)
        }
    }

    copyPassword(){
        const password = this.passwordDisplay.textContent
        if(password){
            ClipboardManager.copyToCLipboard(password)
            .then(()=> this.modal.open("Senha copiada!"))
            .catch(err=> this.modal.open("Erro ao copiar a senha: " + err))
        } else{
            this.modal.open("Não há uma senha gerada para copiar")
        }
    }
}


// Inicializando a aplicação

document.addEventListener("DOMContentLoaded", ()=> new App())


