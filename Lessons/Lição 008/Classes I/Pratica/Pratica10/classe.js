class ValidadorEmail{

        constructor(input, botao){
            this.input = input
            this.botao = botao
            this.mensagem = document.getElementById("mensagem")

            this.botao.addEventListener("click", () => this.validar())
        }

        validar(){
            const email = this.input.value.trim()
            const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|net|org|edu|gov|br)$/;


            if(email === ""){
                this.mensagem.textContent = "O campo não pode estar vazio!"
                this.mensagem.className = "erro"
                return
            } 

            if (regex.test(email)) {
                this.mensagem.textContent = "E-mail válido!";
                this.mensagem.className = "sucesso";
            } else {
                this.mensagem.textContent = "E-mail inválido!";
                this.mensagem.className = "erro";
            }
        }
    }

    const inputEmail = document.getElementById("email");
    const botaoValidar = document.getElementById("validar");

    new ValidadorEmail(inputEmail, botaoValidar);
  