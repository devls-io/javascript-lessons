// Extra para fixar o conteúdo

function calculaImc(peso, altura){

    const imc = peso / (altura * altura)

     function verificarPeso(imc){
        return imc < 18.5 ? "Abaixo do peso" : imc >= 18.5 && imc <= 24.9 ? "Peso normal" : imc >= 25 && imc <= 29.9 ? "Sobrepeso" : "Obesidade"
    }
   

    

    return verificarPeso(imc)
}


console.log(calculaImc(70, 1.75))


