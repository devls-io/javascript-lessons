// 16/05/2025 - Como remover objetos duplicados ? 😭

// Tive um trabalhão mas acabei descobrindo um jeito bacana 😅

function removerDuplicatas(array,chave){
    const valoresVistos = new Set() // guarda valor unico
    const resultado = []

    array.forEach(item=> {
        const valor = item[chave]

        if(!valoresVistos.has(valor)){
            valoresVistos.add(valor);
            resultado.push(item)
        }
    })

    return resultado
}

