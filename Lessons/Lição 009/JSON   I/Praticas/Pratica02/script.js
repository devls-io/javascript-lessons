// refatorando....

async function carregarItem(caminho, tag, posicao, classe){
  try{
    const response = await fetch(caminho);
    const data = await response.text()

    const element = document.createElement(tag) // tag dinamica
    element.innerHTML = data

    element.classList.add(classe)

  
    // notação de colchetes permite acessar propriedades
    document.body[posicao](element)



  } catch(error){
    console.error("Algo deu errado ao carregar!")
  }
}

carregarItem('./partials/header.html', 'header', "prepend", 'site-header')

carregarItem('./partials/footer.html', 'footer', "append", 'site-footer')

