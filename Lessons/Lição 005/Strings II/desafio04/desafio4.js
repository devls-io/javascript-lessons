/* Desafio 4 -

vamos criar uma função que recebe um texto (uma string) e realiza as seguintes operações:

Conta o número de palavras no texto.
Substitui uma palavra específica por outra.
Converte a primeira letra de cada palavra para maiúscula.
Verifica se o texto contém uma palavra específica e retorna sua posição.

*/

let texto = "    O JavaScript é uma linguagem incrivelmente poderosa. Ele pode ser usado para criar sites dinâmicos, jogos e muito mais.  ";

function analisarString(string){
    let palavras = string.split(" ").filter(palavra=> palavra !== "")

    let palavrasMaiusculas = palavras.map(palavra=> palavra[0].toUpperCase() + palavra.substring(1))

    

    console.log(`O texto com maiúsculas: ${palavrasMaiusculas.join(" ")}`)

    console.log(`A string possui ${palavras.length} palavras`)

    let texto2 = string.trim().replace("incrivelmente", "muito")

    console.log(`Texto modificado: ${texto2}`)

    let incluiJogos = string.includes("jogos")
    let indexJogos = string.indexOf("jogos")

    if(incluiJogos){
        console.log(`É possivel criar jogos com JS!, encontramos a palavra na posição ${indexJogos}`)
    } else{
        console.log(`Não sabemos se é possivel criar jogos com JS`)
    }


}


analisarString(texto)

