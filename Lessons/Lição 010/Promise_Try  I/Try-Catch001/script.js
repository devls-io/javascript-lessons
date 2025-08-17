// Try-catch é usado para capturar erros e cada bloco tem sua missão

/*
try - tente fazer algo que pode causar um erro
catch - capture esse erro
finally - execute ações independentemente do que aconteceu
*/

try{
    console.log("Tentando executar uma operação...")

    // pode conter um throw new Error
} catch(erro){
    console.error("Ocorreu um erro:", erro.message)
} finally{
    console.log("Isso sempre será executado, não importa o que aconteça.")
}

