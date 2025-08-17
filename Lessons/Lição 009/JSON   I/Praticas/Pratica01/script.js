fetch('funcionarios.json')
.then(response => response.json())
.then(info => {

    const lista = document.getElementById("listaFuncionarios")
    lista.innerHTML = "" // limpa antes do loop
    info.forEach(item => {
        
        const li = document.createElement("li")
        li.innerHTML = `Nome: ${item.nome} | Idade: ${item.idade} | Cargo: ${item.cargo}`
        lista.appendChild(li)
    })

})
.catch(error => console.error(`Algo deu errado ao carregar as informações!` + error))