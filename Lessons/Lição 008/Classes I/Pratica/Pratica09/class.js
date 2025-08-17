class Botao{
    constructor(elemento, classeAtiva){
        this.elemento = elemento
        this.classeAtiva = classeAtiva
        this.estadoAtivo = false
        this.elemento.addEventListener("click", ()=> this.alternar())
        
    }

    alternar(){
        this.estadoAtivo = !this.estadoAtivo // inverte o valor


        this.elemento.classList.toggle(this.classeAtiva, this.estadoAtivo)
    }

}


const btnPrimario = new Botao(document.getElementById("btnPrimario"), "primary")

const btnSecundario = new Botao(document.getElementById("btnSecundario"), "secondary")

