let form = document.getElementById("form-clima")

form.addEventListener("submit", (event)=> {
    event.preventDefault()

    let resultado = document.getElementById("resultado");
    resultado.style.display = "inline-block"
    

    


    let cidadeEscolhida = document.getElementById("cidade").value

    let urlApi = `https://api.openweathermap.org/data/2.5/weather?q=${cidadeEscolhida}&appid=ea265422566312a356b2ef3ee53a8346&units=metric&lang=pt_br`

    fetch(urlApi)
    .then(response => response.json())
    .then(data=> {
        let nomeCidade = data.name;
        let temperaturaAtual = Math.round(data.main.temp)
        let descricao = data.weather[0].description
        let sensacaoTerm = Math.round(data.main.feels_like)
        let umidade = data.main.humidity
        let velocidadeVento = Math.round(data.wind.speed)
        let codigoIcone = data.weather[0].icon;
        let urlIcone = `https://openweathermap.org/img/wn/${codigoIcone}@2x.png`;

        
        

        resultado.innerHTML = `
          <h2>${nomeCidade}</h2>
          <img src="${urlIcone}" alt="Ícone do clima">
          <p><strong>Temperatura:</strong> ${temperaturaAtual}°C</p>
          <p><strong>Sensação Térmica:</strong> ${sensacaoTerm}°C</p>
          <p><strong>Umidade:</strong> ${umidade}%</p>
          <p><strong>Vento:</strong> ${velocidadeVento} m/s</p>
          <p><strong>Condição:</strong> ${descricao}</p>
        `;

    })


})




