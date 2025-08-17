// Promises são objetos especiais em JS, vamos ver como criar nossa própria para lidar com operações assincronas

// 1º Passo

const minhaPromessa = new Promise((resolve, reject) => {
    setTimeout(()=> {
        const sucesso = true
        
        if(sucesso){
            resolve("Operação concluída com sucesso!")
        } else{
            reject("Ocorreu um erro")
        }
    }, 2000)
})

// resolve -> chamado quando a operação der certo!
// reject  -> chamado quando der ruim!


minhaPromessa
.then((mensagem)=> {
    console.log(mensagem) // Se tudo deu certo: "Operação concluída com sucesso!"
})
.catch((erro)=> {
    console.error(erro) // Se deu erro: "Ocorreu um erro."
})