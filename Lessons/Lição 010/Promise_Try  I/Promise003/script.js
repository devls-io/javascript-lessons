async function buscarUsuarios(){
    try{
        console.log("Buscando usuários...")
        const resposta = await fetch('./usuarios.json')
        
        if(!resposta.ok){
            throw new Error("Erro na resposta da requisição")
        }

        const usuarios = await resposta.json() // convertendo

        console.log("Usuários encontrados:");
        console.log(usuarios)
        console.log("----------------")
    } catch(erro){
        console.error("Erro:", erro)
    }
}

buscarUsuarios()  