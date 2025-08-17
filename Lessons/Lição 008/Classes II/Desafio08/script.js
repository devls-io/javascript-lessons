class Despesa{
    constructor(descricao,valor,categoria){
        this.descricao = descricao.trim()
        this.valor = parseFloat(valor)
        this.categoria = categoria
    }
}

class GerenciadorDespesas{
    constructor(expenseList){
        this.expenseList = expenseList
        this.despesas = this.carregarDespesas()
        this.atualizarLista()

    }

    adicionarDespesa(despesa){
        if(despesa.descricao && !isNaN(despesa.valor) && despesa.categoria){
            this.despesas.push(despesa)
            this.salvarDespesas()
            this.atualizarLista()
        } else{
            alert("Por favor, preencha os campos corretamente")
        }
    }

    removerDespesa(index){
        this.despesas.splice(index,1);
        this.salvarDespesas()
        this.atualizarLista()
    }

    limparTudo(){
        this.despesas = []
        localStorage.removeItem("despesas");
        this.atualizarLista()

        this.gerarGrafico();
    }

    salvarDespesas(){
        localStorage.setItem("despesas", JSON.stringify(this.despesas))
    }

    carregarDespesas(){
        return JSON.parse(localStorage.getItem("despesas")) || [];
    }

    atualizarLista(){
        this.expenseList.innerHTML = ""

        this.despesas.forEach((despesa,index)=> {
            const li = document.createElement("li")
            li.innerHTML = `<strong>${despesa.descricao} - R$ ${despesa.valor.toFixed(2).replace('.', ',')} - ${despesa.categoria}</strong>`;

            const btnRemove = document.createElement("button")
            btnRemove.textContent = "x"
            btnRemove.classList.add("btnRemove")
            btnRemove.addEventListener("click", ()=> this.removerDespesa(index))

            li.appendChild(btnRemove)
            this.expenseList.appendChild(li)
        })

        this.gerarGrafico();
    }

    // Parte referente a gerar o gráfico com google charts

    gerarGrafico() {
        if (this.despesas.length === 0) {
            document.getElementById("expense-chart").innerHTML = "<p>Nenhuma despesa registrada.</p>";
            return;
        }
    
        google.charts.load("current", { packages: ["corechart"] });
        google.charts.setOnLoadCallback(() => {
            const data = new google.visualization.DataTable();
            data.addColumn("string", "Categoria");
            data.addColumn("number", "Valor");
    
            // Referência correta para this
            const categorias = {};
            this.despesas.forEach(despesa => {
                categorias[despesa.categoria] = (categorias[despesa.categoria] || 0) + despesa.valor;
            });
    
            // Adicionar os dados no gráfico
            Object.entries(categorias).forEach(([categoria, valor]) => {
                data.addRow([categoria, valor]);
            });
    
            const options = {
                title: "",
                pieHole: 0.4,
                chartArea: { width: "90%", height: "70%" },
                legend: { position: "top" , maxLines: 2, textStyle: { fontSize: 13 }, alignment: "center",  },  
                tooltip: { trigger: "selection" }
            };
    
            const chart = new google.visualization.PieChart(document.getElementById("expense-chart"));
            chart.draw(data, options);
    
            // Redesenhar gráfico ao redimensionar a tela
            window.addEventListener("resize", () => chart.draw(data, options));
        });
    }
    
    
    
    



    
}

class App{
    constructor(){
        this.form = document.getElementById("expense-form")
        this.description = document.getElementById("description")
        this.amount = document.getElementById("amount")
        this.category = document.getElementById("category")
        this.expenseList = document.getElementById("expense-list") // ul
        this.clearAllButton = document.getElementById("clear-all")

        this.gerenciador = new GerenciadorDespesas(this.expenseList)

        this.form.addEventListener("submit", (event)=> {
            event.preventDefault();

            const despesa = new Despesa(this.description.value, this.amount.value, this.category.value)

            this.gerenciador.adicionarDespesa(despesa)
            this.form.reset()
            this.description.focus()
        });

        this.clearAllButton.addEventListener("click", ()=> this.gerenciador.limparTudo())
    }
}

const app = new App()