class AlternativeMode{
    constructor(button){
        this.button = document.getElementById(button)
        this.body = document.body
        this.init()
       
        
    }

    init(){

        // Verificar se há uma preferencia salva
        const savedMode = localStorage.getItem('theme')
        if(savedMode === 'dark'){
            this.body.classList.add('darkMode')
            this.button.textContent = "🌞";
        }
        
        this.button.addEventListener("click", ()=> this.toggleMode())
    }

    toggleMode(){

        this.body.classList.toggle('darkMode')

        if(this.body.classList.contains('darkMode')){  
            this.button.textContent = '🌞'
            localStorage.setItem('theme', 'dark')
            
        } else{
           this.button.textContent = '🌙'
           localStorage.setItem('theme', 'light')
        }

    }
}

new AlternativeMode('alternativeMode')

