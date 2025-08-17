const modoEscuroBtn = document.getElementById("modoEscuroBtn")
const modoIcone = document.getElementById("modoIcone")
const body = document.body

modoEscuroBtn.addEventListener("click", ()=>{
    body.classList.toggle("dark-mode")

    if(body.classList.contains("dark-mode")){
        modoIcone.classList.replace("bi-moon-fill", "bi-sun-fill");
        modoEscuroBtn.title = "Alterar para modo Claro 🌞"
    } else{
        modoIcone.classList.replace("bi-sun-fill", "bi-moon-fill");
        modoEscuroBtn.title = "Alterar para modo Escuro 🌙"
    }
})

function exibirHoraData(){
    const dataAtual = new Date();
    const horas = String(dataAtual.getHours()).padStart(2, "0")
    const minutos = String(dataAtual.getMinutes()).padStart(2, "0")
    const data = dataAtual.toLocaleDateString('pt-BR')

    // Atualizar o conteúdo

    document.getElementById("hora-data").textContent= `📅 ${data} - ${horas}:${minutos} ⏰`;

}

setInterval(exibirHoraData, 1000);

exibirHoraData()


let modalExibido = false;  // Variável de controle para garantir que o modal apareça apenas uma vez

const modal = document.getElementById("modal")

document.addEventListener("mouseout", function(event) {
    // Verifica se o mouse está saindo da janela pela parte superior e se o modal ainda não foi exibido
    if (event.clientY < 0 && !modalExibido) {
        modal.style.display = "flex";  // Exibe o modal
        modalExibido = true;  // Marca que o modal já foi exibido
    }
});

document.getElementById("closeModal").addEventListener("click", function(){
    modal.style.display = "none";  // Fecha o modal
});

document.getElementById("githubButton").addEventListener("click", function(){
    const githubLink = window.open("https://github.com/Ls-Leonardo", "_blank");  // Abre o GitHub em uma nova aba
    githubLink.opener = null;  // Impede que a página original seja acessada
    document.getElementById("modal").style.display = "none";  // Fecha o modal
});

// Fechar o modal ao clicar fora dele
window.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});





// Animação no Scroll

const observer = new IntersectionObserver((entries, observer)=>{
    entries.forEach(entry =>{
        if(entry.isIntersecting){
 // Quando a seção entra na tela, adicionamos a classe "visible"
            entry.target.classList.add("visible")
            observer.unobserve(entry.target) // deixa de observar
        }
    })
}, {threshold: 0.4}) // 40% da seção deve estar visível

const sections = document.querySelectorAll(".fade-section")

sections.forEach(section=> {
    observer.observe(section)
})


// Função para rolar para o topo ao clicar na seta
document.getElementById("scrollToTop").addEventListener("click", function(e){
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: "smooth"  // Rolagem suave
    });
});
