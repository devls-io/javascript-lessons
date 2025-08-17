const form = document.getElementById("expense-form")
const description = document.getElementById("description")
const amount = document.getElementById("amount")
const category = document.getElementById("category")
const submit = document.getElementById("submit")
const expenseList = document.getElementById("expense-list")
const clearAllList = document.getElementById("clear-all")
let arrayDespesas = []

function addExpense(){
    let expenseDescription = description.value.trim()
    let expenseAmount = amount.value
    let expenseCategory = category.value

    if(expenseDescription && !isNaN(expenseAmount) && expenseCategory){
        arrayDespesas.push({expenseDescription, expenseAmount, expenseCategory})

        // Armazenar no localStorage
        localStorage.setItem("despesas", JSON.stringify(arrayDespesas))

        // Exibir lista de despesas
        form.reset()
        displayExpenses();
    } else{
        alert("Por favor preencha os campos corretamente")
    }
}

// Ao carregar a página
window.onload = function() {
    const storedExpenses = localStorage.getItem("despesas")
    if(storedExpenses){
        arrayDespesas = JSON.parse(storedExpenses)
    }
    displayExpenses();
};


function displayExpenses(){
    expenseList.innerHTML = ""

    arrayDespesas.forEach((item, index)=> {
        const li = document.createElement("li")
        li.innerHTML = `<strong>${item.expenseDescription} R$ ${parseFloat(item.expenseAmount).toFixed(2).replace('.', ',')} - ${item.expenseCategory}</strong> `

        const btnRemove = document.createElement("button")
        btnRemove.textContent = "x"
        btnRemove.classList.add("btnRemove") // para estilizar
        btnRemove.addEventListener("click", ()=>{
            arrayDespesas.splice(index, 1)
            li.remove() // remover elemento da lista
            localStorage.setItem("despesas", JSON.stringify(arrayDespesas))
            generateChart();
            description.focus()
            
        })

        li.appendChild(btnRemove)
        expenseList.appendChild(li)




    })

    generateChart();

}

// Submit and clearAllList

submit.addEventListener("click", (event)=>{
    event.preventDefault()
    addExpense()
})


clearAllList.addEventListener("click", ()=>{
    arrayDespesas = []

    localStorage.removeItem("despesas")

    displayExpenses()
})




window.addEventListener("beforeunload", function() {
    localStorage.removeItem("despesas");  // Limpa o item específico do localStorage
});



// Gráficos com chart.js


function generateChart(){
    const categories = arrayDespesas.reduce((acc, curr)=> {
        if(!acc[curr.expenseCategory]){
            acc[curr.expenseCategory] = 0
        }
        acc[curr.expenseCategory] += parseFloat(curr.expenseAmount)
        return acc
    }, {})


    const labels = Object.keys(categories);
    const data = Object.values(categories)

    const ctx = document.getElementById("expense-chart").getContext("2d")

    if(window.chart){
        window.chart.destroy() 
    }

    window.chart = new Chart(ctx, {
        type: 'pie', // Tipo de gráfico (pode ser 'bar', 'pie', 'line', etc.)
        data: {
            labels: labels,  
            datasets: [{
                data: data,
                backgroundColor: ['#FF5733', '#33FF57', '#3357FF', '#FF33A1', '#FF8C00', '#8A2BE2'],
                label: 'Despesas por Categoria', 
            }]
        },
        options: {
            responsive: false,
            
            plugins: {
                legend: {
                    display: true,  // Certifica que a legenda será exibida
                    position: 'top', // Posição da legenda (pode ser 'top', 'bottom', 'left', 'right')
                    labels: {
                        boxWidth: 20, // Largura do box (o quadrado colorido na legenda)
                        font: {
                            size: 14, // Tamanho da fonte
                        },
                        generateLabels: function(chart) {
                            // Gerar manualmente as labels da legenda
                            const data = chart.data;
                            if (data.labels.length && data.datasets.length) {
                                return data.labels.map((label, i) => {
                                    const dataset = data.datasets[0];
                                    const backgroundColor = dataset.backgroundColor[i];
                                    return {
                                        text: label, // O nome da categoria que vai aparecer na legenda
                                        fillStyle: backgroundColor, // Cor do quadrado colorido
                                        strokeStyle: backgroundColor, // Cor da borda do quadrado colorido
                                        lineWidth: 2 // Largura da borda
                                    };
                                });
                            }
                            return [];
                        }
                    }
                }
            }
        }
    });
}


// Corrigindo o bug do gráfico

window.addEventListener('resize', function() {
    if(window.chart) {
        window.chart.resize(); // Força o redimensionamento do gráfico
    }
});