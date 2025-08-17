const regexTelefone = /^\(\d{2}\)\s\d{5}-\d{4}$/; // Regex do telefone
const mensagem = document.getElementById("mensagem");
const lista = document.getElementById("listaContatos");
const form = document.getElementById("formTelefone");
const inputTelefone = document.getElementById("telefone")

inputTelefone.focus()

class Contato {
    constructor(nome, telefone) {
        this.nome = nome;
        this.telefone = telefone;
    }

    static validarNome(nome) {
        const regexNome = /^[a-zA-ZáàãâäéèêëíìîïóòôöúùûüçÇ ]+$/;
        return regexNome.test(nome);
    }

    static validarTelefone(telefone) {
        const regexTelefone = /^\(\d{2}\)\s\d{4,5}-\d{4}$/; // Adapte conforme necessário
        return regexTelefone.test(telefone);
    }

    static exibirMensagem(mensagem, tipo) {
        const mensagemEl = document.getElementById('mensagem');
        mensagemEl.textContent = mensagem;
        mensagemEl.className = tipo;
        mensagemEl.style.opacity = 1;
        setTimeout(() => {
            mensagemEl.style.opacity = 0;
        }, 3000);
    }
}


class ListaContatos {
    constructor() {
        this.listaContatos = this.carregarDados() || [];
    }

    adicionarContato(contato) {
        if (contato) {
            this.listaContatos.push(contato);
            this.salvarLocalStorage()
            this.atualizarLista();
        }
    }

    removerContato(index) {
        this.listaContatos.splice(index, 1);
        this.salvarLocalStorage()
        this.atualizarLista();
    }

    salvarLocalStorage(){
        localStorage.setItem('listaContatos', JSON.stringify(this.listaContatos))
    }

    carregarDados(){
        const dados = JSON.parse(localStorage.getItem('listaContatos'))

        if(Array.isArray(dados)){
            return dados.map(c=> new Contato(c.nome, c.telefone))
        }

        return null

    }



    atualizarLista() {
        lista.innerHTML = ""; // Limpa a lista

        this.listaContatos.forEach((item, index) => {
            const li = document.createElement("li");
            li.innerHTML = `<p class="spanTexto"><strong>Nome:</strong> ${item.nome}<br><strong>Telefone:</strong> ${item.telefone}</p>`;

            const botaoRemover = document.createElement("button");
            botaoRemover.textContent = "Remover Contato";
            botaoRemover.classList.add("btn-remove");
            botaoRemover.addEventListener("click", () => {
                this.removerContato(index);
                Contato.exibirMensagem("Contato removido com sucesso!", "sucesso");
            });

            li.appendChild(botaoRemover);
            lista.appendChild(li);
        });
    }
}

const listaDeContatos = new ListaContatos();
listaDeContatos.atualizarLista();




form.addEventListener("submit", (e) => {
    e.preventDefault();

    const telefone = inputTelefone.value.trim();
    const nome = document.getElementById("nome").value.trim();

    // Validação dos campos
    if (telefone && nome) {
        if (!Contato.validarNome(nome)) {
            Contato.exibirMensagem("Nome inválido! Tente novamente", "erro");
            return;
        }

        if (!Contato.validarTelefone(telefone)) {
            Contato.exibirMensagem("Telefone no formato incorreto! Tente novamente", "erro");
            return;
        }

        const novoContato = new Contato(nome, telefone);

        Contato.exibirMensagem("Contato adicionado com sucesso!", "sucesso");
        listaDeContatos.adicionarContato(novoContato);
        form.reset();
        inputTelefone.focus();
    } else {
        alert("Por favor, insira os campos corretamente.");
    }
});

