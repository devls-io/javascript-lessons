const form = document.getElementById("formulario")
const senhaInput = document.getElementById("senha")
const aviso = document.getElementById("aviso")
const loader = document.getElementById("loader");

form.addEventListener("submit", function(e){
    e.preventDefault(); // previne o envio para fazer a validação
    if(senhaInput.value.length < 5){
       
        aviso.textContent = "A senha precisa ter pelo menos 5 caracteres!"
        aviso.style.color = "red"
    } else{
        aviso.textContent = "Formulário sendo enviado..."
        aviso.style.color = "blue"

        loader.style.display = "block" // mostra o loader
        form.style.opacity = "0.5"; 

        // Desativar os inputs após envio

        const elementos = form.querySelectorAll("input, button");
        elementos.forEach(el => el.disabled = true)
        setTimeout(() => {
            loader.style.display = "none";
            aviso.textContent = "Formulário enviado com sucesso!"
            aviso.style.color = "green"
            //form.submit();  
        }, 3000);

        

       
    }
    
  
    
})