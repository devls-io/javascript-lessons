const inputTamanho = document.getElementById("tamanho");
const btnGerarSenha = document.getElementById("gerarSenhaBtn");
const pSenha = document.getElementById("senhaGerada");
const btnCopiarSenha = document.getElementById("copiarSenhaBtn");

function gerarSenha() {
    const tamanho = inputTamanho.value.trim();

    if (!tamanho || isNaN(tamanho) || tamanho < 1 || tamanho > 50) {
        abrirModal("Por favor, insira um número válido para o tamanho da senha. -- max: 50");
        return;
    }

    // Definindo caracteres possíveis para a senha
    const caracteres = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*-_,.~";

    let senhaGerada = "";

    for (let i = 0; i < tamanho; i++) {
        const randomIndex = Math.floor(Math.random() * caracteres.length);
        senhaGerada += caracteres[randomIndex];
    }

    pSenha.textContent = senhaGerada;
    inputTamanho.value = "";
    btnCopiarSenha.style.display = "block";

    abrirModal("Senha gerada com sucesso!");
}

function copiarSenha() {
    const senha = pSenha.textContent;

    if (senha) {
        navigator.clipboard.writeText(senha)
            .then(() => {
                abrirModal("Senha copiada!");
            })
            .catch(err => {
                abrirModal("Erro ao copiar a senha: " + err);
            });
    } else {
        abrirModal("Não há senha gerada para copiar");
    }
}

btnGerarSenha.addEventListener("click", gerarSenha);
btnCopiarSenha.addEventListener("click", copiarSenha);

const modal = document.getElementById("modal");
const btnFecharModal = document.getElementById("fecharModal");



// Função para abrir o modal
function abrirModal(mensagem) {
    const modalMessage = document.getElementById("modal-message");
    modalMessage.textContent = mensagem;
    modal.style.display = "flex"; // Exibe o modal
}

// Função para fechar o modal
btnFecharModal.addEventListener("click", () => {
    modal.style.display = "none"; // Esconde o modal
});

// Fechar o modal ao clicar fora dele
window.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});
