const botao = document.getElementById('carregar')
const spinner = document.getElementById('spinner')

botao.addEventListener('click', async ()=> {
    spinner.style.display = "block"

    try{
        await carregarDados();
        console.log(`Dados carregados`)
    } catch(error){
        console.error("Deu ruim", error)
    } finally{
        spinner.style.display = "none"
    }
})

async function carregarDados(){

    return new Promise((resolve, reject)=> {
        setTimeout(()=> {
            const sucesso = Math.random() > 0.5;
            if(sucesso){
                resolve()
            } else{
                reject(new Error("Falha"))
            }
        }, 2000)
    })
}