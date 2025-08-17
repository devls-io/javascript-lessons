// setInterval é uma função que executa outra repetidamente dentro de um intervalo de tempo fixo em ms

let contador = 0

const intervalo = setInterval(()=> {
    contador++;
    console.log(`Contador: ${contador}`);

    if(contador === 5){
        clearInterval(intervalo) // para o intervalo
        console.log("Contagem encerrada!")
    }
}, 1000)

/*

contador é só o número que vai mudando.

intervalo é o ID do temporizador criado pelo setInterval().

clearInterval(intervalo) usa o ID que foi gerado para parar o temporizador.

*/

