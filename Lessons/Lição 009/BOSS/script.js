const form = document.getElementById("form-clima").addEventListener("submit", async (e)=> {
e.preventDefault()

const city = document.getElementById("cidade").value

const apiKey = `YOUR_API_KEY`
const url = `http://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${encodeURIComponent(city)}&days=7&lang=pt`

const h2 = document.getElementById("city-name")
h2.innerHTML = ""
h2.innerHTML = `Previsão do Tempo em ${city}`

const containerCards = document.getElementById("containerCards")
containerCards.innerHTML = ""; 

function getDayofWeek(dateString){
    const date = new Date(dateString + "T00:00:00") // obj date
    const daysOfWeek = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"] // 0 a 6
    return daysOfWeek[date.getDay()] // return days
}

function formatDate(dateString) {
    const dateParts = dateString.split("-");  // Divide a data no formato YYYY-MM-DD
    return `${dateParts[2]}-${dateParts[1]}-${dateParts[0]}`;  // Retorna no formato DD-MM-YYYY
}



try{
    const response = await fetch(url)
    const data = await response.json();

    for(i=0; i <= 6; i++){
        const divCard = document.createElement("div")
        const pDate = document.createElement("p")
        const pCondition = document.createElement("p")
        const pAvgTemp = document.createElement("p")
        const pWind = document.createElement("p")
        const icon = document.createElement("img")
        

        divCard.classList.add("cards")

        const formattedDate = formatDate(data.forecast.forecastday[i].date)

        // Adiciona a data com o nome do dia da semana
        const dayOfWeek = getDayofWeek(data.forecast.forecastday[i].date);

        pDate.innerHTML = `📅${dayOfWeek}, ${formattedDate}`;


        pAvgTemp.innerHTML = `🌡️ Temperatura Média: ${data.forecast.forecastday[i].day.avgtemp_c} °C`
        pCondition.innerHTML = `📝${data.forecast.forecastday[i].day.condition.text}`
        pWind.innerHTML = `🌬️ Vento: ${data.forecast.forecastday[i].day.maxwind_kph} km/h`


        icon.src = `https:${data.forecast.forecastday[i].day.condition.icon}`
        icon.alt = data.forecast.forecastday[i].day.condition.text


        divCard.appendChild(pDate)
        divCard.appendChild(pCondition)
        divCard.appendChild(pAvgTemp)
        divCard.appendChild(pWind)
        divCard.appendChild(icon)
        containerCards.appendChild(divCard)

        divCard.offsetHeight; // prevenir bugs com o primeiro card

        setTimeout(() => {
            divCard.classList.add("fade-in");
        }, 400 * i); // Delay para cada card (400ms)

    }
   
} catch(error){
    console.error("Erro ao carregar dados:" , error)
}

})