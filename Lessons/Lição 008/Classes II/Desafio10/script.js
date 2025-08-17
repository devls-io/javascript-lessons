// Começar a trabalhar nas novas funcionalidades aqui

class ModoClaroEscuro{
    constructor(){
        this.modoEscuroBtn = document.getElementById("modoEscuroBtn")
        this.modoIcone = document.getElementById("modoIcone")
        this.body = document.body
        this.init()
    }

    init(){
        this.modoEscuroBtn.addEventListener("click", ()=> {
            this.toggleModoEscuro()
        })
    }

    toggleModoEscuro(){
        this.body.classList.toggle("dark-mode")

        if (this.body.classList.contains("dark-mode")) {
            this.modoIcone.classList.replace("bi-moon-fill", "bi-sun-fill");
            this.modoEscuroBtn.title = "Alterar para modo Claro 🌞";
        } else {
            this.modoIcone.classList.replace("bi-sun-fill", "bi-moon-fill");
            this.modoEscuroBtn.title = "Alterar para modo Escuro 🌙";
        }
    }
}

class AumentarFonte {
    constructor() {
        this.botaoAumentarFonte = document.getElementById("aumentarFonteBtn");
        this.icone = document.getElementById("iconeFonte");
        this.body = document.body;
        this.modoGrande = false; // Variável para controlar o modo (normal ou grande)
        this.init();
    }

    init() {
        this.botaoAumentarFonte.addEventListener("click", () => this.alterarModoFonte());
    }

    alterarModoFonte() {
        // Alterna entre o modo Normal e o modo Grande
        this.modoGrande = !this.modoGrande;

        if (this.modoGrande) {
            // Ativa o modo grande
            this.body.style.fontSize = "1.2em";  
            this.icone.classList.replace("bi-fonts", "bi-type"); 
            this.botaoAumentarFonte.title = "Alterar para o modo normal da fonte";
        } else {
            // Restaura o modo normal
            this.body.style.fontSize = "1em";  // Valor padrão do CSS
            this.icone.classList.replace("bi-type", "bi-fonts"); // Ícone para o modo normal
            this.botaoAumentarFonte.title = "Aumentar o tamanho da fonte";
        }
    }
}


class ModoRelax{
    constructor(){
        this.modoRelaxBtn = document.getElementById("modoRelaxBtn")
        this.modoIcone = document.getElementById("relaxIcone")
        this.audio = new Audio("musica.mp3");
        this.audio.loop = true
        this.audio.volume = 0.2
        this.init();
    }

    init(){
        this.modoRelaxBtn.addEventListener("click", ()=> this.toggleMusica())
    }

    toggleMusica(){
        if (this.audio.paused) {
            this.audio.play();
            this.modoIcone.classList.replace("bi-headphones", "bi-pause-circle-fill");
            this.modoRelaxBtn.title = "Desligar Música";
        } else {
            this.audio.pause();
            this.modoIcone.classList.replace("bi-pause-circle-fill", "bi-headphones");
            this.modoRelaxBtn.title = "Ligar Música";
        }
    }
}

new ModoRelax()


class Relogio{
    constructor(elemento){
        this.elemento = document.getElementById(elemento)
        this.init()
    }

    init(){
        this.atualizarHora();
        setInterval(()=> this.atualizarHora(), 1000)
    }

    atualizarHora(){
        const dataAtual = new Date()
        const horas = String(dataAtual.getHours()).padStart(2, "0")
        const minutos = String(dataAtual.getMinutes()).padStart(2, "0")
        const data = dataAtual.toLocaleDateString("pt-BR");
        this.elemento.textContent =  `📅 ${data} - ${horas}:${minutos} ⏰`;
    }
}

class Modal{
    constructor(modalId, closeId){
        this.modal = document.getElementById(modalId)
        this.close = document.getElementById(closeId)
        this.modalExibido = false;
        this.githubButton = document.getElementById("githubButton"); 
        this.init()
    }

    init(){
        document.addEventListener("mouseout", (event)=> this.exibirModal(event));
        this.close.addEventListener("click", ()=> this.fecharModal())

        window.addEventListener("click", (event)=> {
            if(event.target === this.modal) this.fecharModal()
        })

        this.githubButton.addEventListener("click", ()=> {
            window.open("https://github.com/Ls-Leonardo", "_blank")
        })

        
    }

    exibirModal(event){
        if(event.clientY < 0 && !this.modalExibido){
            this.modal.style.display = "flex";
            this.modalExibido = true
        }
    }

    fecharModal(){
        this.modal.style.display = "none"
    }
    
}


class ScrollObserver{
    constructor(seletor){
        this.sections = document.querySelectorAll(seletor)
        this.observer = new IntersectionObserver((entries)=> {
            this.onIntersect(entries), {threshold: 0.4}
        });

        this.init()
    }

    init(){
        this.sections.forEach((section)=> this.observer.observe(section))
    }

    onIntersect(entries){
        entries.forEach((entry)=> {
            if(entry.isIntersecting){
                this.observer.unobserve(entry.target);
                entry.target.classList.add("visible")
            }
        })
    }
}

class ScrollToTop{
    constructor(){
        this.scroll = document.getElementById("scrollToTop")
        this.init()

    
    }

    init(){
        this.scroll.addEventListener("click", (e)=> this.rolarParaTopo(e))
    }

    rolarParaTopo(e){
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })

    }
}

new ScrollObserver(".fade-section");
new ScrollToTop();
new Relogio("hora-data")
new Modal("modal", "closeModal")
new ModoClaroEscuro();
new AumentarFonte();

