async function buscarUsuarios(){
    try{
        const resposta = await fetch('./usuarios.json')

        if(!resposta.ok){
            throw new Error("Erro ao carregar dados")
        }

        const usuarios = await resposta.json()
        // Agora "usuarios" é um objeto que tem "masculinos" e "femininos"

       console.log("Usuários Masculinos:")
       usuarios.masculinos.forEach(usuario=> {
        console.log(`Nome: ${usuario.nome}, Idade: ${usuario.idade}`)
       })

       console.log("--------------------")

       console.log("Usuários Femininos:")
       usuarios.femininos.forEach(usuario=> {
        console.log(`Nome: ${usuario.nome}, Idade: ${usuario.idade}`)
       })

    } catch(error){
        console.error("Ocorreu um erro:", error)
    }
}

buscarUsuarios()