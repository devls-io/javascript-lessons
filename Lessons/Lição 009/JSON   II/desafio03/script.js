const quoteTextField = document.getElementById("quoteText");
const quoteAuthorField = document.getElementById("quoteAuthor");
const buttonNewQuote = document.getElementById("newQuoteBtn");
const copyBtn = document.getElementById("copyBtn");

async function fetchQuote(){

    try{
        const response = await fetch("https://api.api-ninjas.com/v1/quotes", {
            method: "GET",
            headers: {"X-Api-Key": "YOUR_API_KEY"}
        });

        const data = await response.json()
        return data[0]; // [0] porque é apenas 1 requisição
    } catch(error){
        console.error("Erro ao buscar citação:" , error)
        return null
    }

}

async function translateText(text) {
    try {
        const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|pt`);
        const data = await response.json();
        return data.responseData.translatedText || text;
    } catch (error) {
        console.error("Erro ao Traduzir", error);
        return text;
    }
}

async function generateQuote(){
    buttonNewQuote.disabled = true;
    copyBtn.style.display = "none"
    quoteTextField.textContent = "Carregando..."
    quoteAuthorField.textContent = "";

    const quoteData = await fetchQuote();
    if(!quoteData){
        quoteTextField.textContent = "Erro ao carregar citação. Tente novamente!"
        buttonNewQuote.disabled = false
        return
    }

    const translatedQuote = await translateText(quoteData.quote)
    quoteTextField.textContent = `"${translatedQuote}"`;
    quoteAuthorField.textContent = `— ${quoteData.author}`;
    copyBtn.style.display = "block"

    buttonNewQuote.disabled = false;
}


buttonNewQuote.addEventListener("click", generateQuote);

class CopyButton{
    constructor(buttonElement){
        this.button = buttonElement
        this.init()
    }

    init(){
        this.button.addEventListener("click", ()=> this.copyToClipboard())
    }

    async copyToClipboard(){
        try{
            const text = `${quoteTextField.textContent} ${quoteAuthorField.textContent}`

            await navigator.clipboard.writeText(text);
            alert("Citação Copiada!")
        } catch(err){
            console.error("Erro ao copiar", err)
        }
    }
}

new CopyButton(copyBtn)