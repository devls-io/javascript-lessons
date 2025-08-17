let exchangeRates = null; // Armazena as taxas da API
let currentBaseCurrency = null; // Armazena a moeda de origem atual

document.getElementById("form").addEventListener("submit", async function (e) {
    e.preventDefault();

    const amount = parseFloat(document.getElementById("inputNumber").value);
    const fromCurrency = document.getElementById("selectOrigin").value;
    const toCurrency = document.getElementById("selectDestiny").value;
    const resultElement = document.getElementById("Result");

    if (isNaN(amount) || amount <= 0) {
        resultElement.textContent = "Por favor, insira um valor válido";
        return;
    }

    try {
        // Se a moeda de origem mudou ou os dados ainda não foram carregados, faz a requisição
        if (!exchangeRates || fromCurrency !== currentBaseCurrency) {
            const url = `https://v6.exchangerate-api.com/v6/e598a9fee8bbdb4732148059/latest/${fromCurrency}`;
            const response = await fetch(url);
            const data = await response.json();

            if (data.result !== "success") {
                alert("Erro ao buscar a taxa de câmbio") 
                return;
            }

            exchangeRates = data.conversion_rates; // Salva as taxas para reutilização
            currentBaseCurrency = fromCurrency; // Atualiza a moeda de origem atual
        }

        // Usa os valores armazenados para conversão sem chamar a API de novo
        const rate = exchangeRates?.[toCurrency] || "Moeda não encontrada";
        const convertedAmount = (amount * rate).toFixed(2);
        resultElement.style.display = "block"
        resultElement.textContent = `${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;

    } catch (error) {
        alert("Erro ao conectar com a API");
    }
});
