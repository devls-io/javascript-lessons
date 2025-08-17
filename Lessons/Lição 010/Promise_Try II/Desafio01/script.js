const jokeP = document.getElementById("jokeP")

const jokeButton = document.getElementById("jokeButton")


jokeButton.addEventListener("click", async ()=> {

    jokeButton.disabled = true;
    
    

    try{
        const url = `https://api.api-ninjas.com/v1/jokes`
        const apiKey = `YOUR_API_KEY`
        
        jokeP.innerHTML = `Buscando... <span class="spinner"></span>`
        
        const response = await fetch(url, {
            method: "GET",
            headers: {'X-Api-Key': apiKey}
        })

        if(!response.ok){
            throw new Error("Erro ao carregar dados")
        }
        

        const data = await response.json() // data.joke 

       

        const jokeText = data[0].joke

        const joke = await translate(jokeText)

        jokeP.innerHTML = `${joke}`

        

        

    } catch(error){
        console.error("Erro:", error)
        jokeP.innerHTML = "Algo deu errado 😕";
    } finally{
        jokeButton.disabled = false;
    }


    
})

async function translate(text){
    try{
       const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|pt-BR`);

        if(!response.ok){
            throw new Error("Erro ao traduzir o texto")
        }

       const data = await response.json()
       return data.responseData.translatedText
    } catch(error){
        console.error("Erro ao traduzir", error)
        return text;
    }
}



