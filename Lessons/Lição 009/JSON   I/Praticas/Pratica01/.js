fetch('funcionarios.json')
.then(response => response.json())
.then(info => {

    const lista = document.getElementById("listaFuncionarios")
    lista.innerHTML = ""
    for(let i = 0; i <= 2; i++){
        
        const li = document.createElement("li")
        li.innerHTML = `Nome: ${info[i].nome} | Idade: ${info[i].idade} | Cargo: ${info[i].cargo}`
        lista.appendChild(li)
        
    }

})
.catch(error => console.error(`Algo deu errado ao carregar as informações!` + error))