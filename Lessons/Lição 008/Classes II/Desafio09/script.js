localStorage.clear()

class Quiz{
    constructor(questions){
        this.questions = questions
        this.currentQuestionIndex = 0
        this.correctAnswers = 0
        const answeredQuestions = localStorage.getItem('answeredQuestions');
        this.answeredQuestion = answeredQuestions ? JSON.parse(answeredQuestions) : Array(this.questions.length).fill(false);

        this.init()
    }

    init(){
        document.getElementById("btn-intro").addEventListener("click", ()=> this.startQuiz())

        document.getElementById("btnNext").addEventListener("click", ()=> this.nextQuestion())

        document.getElementById("btnPrev").addEventListener("click", ()=> this.prevQuestion())
    }

    startQuiz(){
        document.getElementById("intro").style.display = "none"
        document.getElementById("questionContainer").style.display = "block"
        this.renderQuestion();
    }

    renderQuestion(){
        const questionElement = document.getElementById("question")//p
        const alternativeList = document.getElementById("alternative-list")//ul
        alternativeList.innerHTML = ""

        const item = this.questions[this.currentQuestionIndex]; // OBJ
        questionElement.innerHTML = item.questionText

        item.choices.forEach((choice)=> {
            const li = document.createElement("li")
            const buttonChoice = document.createElement("button")
            buttonChoice.innerHTML = choice

            if(this.answeredQuestion[this.currentQuestionIndex]){
                buttonChoice.disabled = true
            } else{
                buttonChoice.addEventListener("click", ()=> this.validateAnswer(buttonChoice, item.answer))
            }

            li.appendChild(buttonChoice)
            alternativeList.appendChild(li)
        });

        this.updateButtonStyles() 
    }

    validateAnswer(selectedButton, correctAnswer){
        const buttons = document.querySelectorAll("#alternative-list button") // todos os botões da UL

        buttons.forEach((btn)=> {
            btn.disabled = true
            
        })

        if(selectedButton.innerHTML === correctAnswer){
            selectedButton.classList.add("correct")
            this.correctAnswers++
        } else{
            selectedButton.classList.add("incorrect");
            buttons.forEach((btn) => {
                if(btn.innerHTML === correctAnswer){
                    btn.classList.add("correct")
                }
            })
        }

        this.answeredQuestion[this.currentQuestionIndex] = true
        localStorage.setItem('answeredQuestions', JSON.stringify(this.answeredQuestion))

        if(this.answeredQuestion.every((answered)=> answered)){
             document.getElementById("btnPrev").style.display = "none"
             document.getElementById("btnNext").style.display = "none"
            this.showResultButton()
        }
    }

    showResultButton(){
        const buttonShowScore = document.createElement("button");
        buttonShowScore.innerHTML = "Ver Pontuação";
        buttonShowScore.addEventListener("click", ()=> {
            buttonShowScore.style.display = "none"
            this.showResult()
        })
        document.getElementById("questionContainer").appendChild(buttonShowScore)

        document.getElementById("btnNext").disabled = true;
        document.getElementById("btnPrev").disabled = true;
    }

    nextQuestion(){
        if(this.currentQuestionIndex < this.questions.length-1){
            this.currentQuestionIndex++
            this.renderQuestion()
            this.updateAnsweredState();
        }

      
    }

    prevQuestion(){
        if(this.currentQuestionIndex > 0){
            this.currentQuestionIndex--;
            this.renderQuestion()
            this.updateAnsweredState();
        }

     
    }

   
updateAnsweredState() {
    const buttons = document.querySelectorAll("#alternative-list button"); // Todos os botões da UL

    // Se a questão foi respondida (verificando no array de answeredQuestion)
    if (this.answeredQuestion[this.currentQuestionIndex]) {
        buttons.forEach((btn) => {
            btn.classList.add("answered"); // Adiciona a classe 'answered' para a questão respondida
            btn.disabled = true; // Desabilita os botões após responder
        });
    } else {
        // Se a questão não foi respondida, os botões ficam ativos
        buttons.forEach((btn) => {
            btn.classList.remove("answered"); // Remove a classe 'answered' para permitir interação
            btn.disabled = false; // Habilita os botões se não foi respondido
        });
    }
}

    showResult(){
        document.getElementById("questionContainer").style.display = "none"

        const resultContainer = document.createElement("div");
        resultContainer.classList.add("result-container")
        resultContainer.innerHTML =  `<p>Você acertou ${this.correctAnswers} de ${this.questions.length} questões!</p>`;

        const explanationContainer = document.createElement("div")
        explanationContainer.classList.add("explanation-container")

        this.questions.forEach((question)=> {
            const explanationElement = document.createElement("p")
            explanationElement.classList.add("explanation")

            explanationElement.innerHTML = `
                <span class="question-text"><strong>${question.questionText}</strong></span><br>
                <span class="correct-answer">Resposta correta: ${question.answer}</span><br>
                <span class="explanation-text">Explicação: ${question.Explanation}</span><br><br><hr>
            `;
            explanationContainer.appendChild(explanationElement);

        }
        );

        resultContainer.appendChild(explanationContainer)

        document.getElementById("content").appendChild(resultContainer)
        //document.body.appendChild(resultContainer)

        const buttonReset = document.createElement("button")
        buttonReset.innerHTML = "Reiniciar Quiz";
        buttonReset.addEventListener("click", ()=> {
            resultContainer.style.display = "none"
            this.resetQuiz()
        })

        resultContainer.appendChild(buttonReset)
    }
    

    resetQuiz() {
        document.getElementById("btnPrev").style.display = "inline-block"
        document.getElementById("btnNext").style.display = "inline-block"
        this.currentQuestionIndex = 0; 
        this.correctAnswers = 0;         
        this.answeredQuestion = Array(this.questions.length).fill(false);
        localStorage.setItem('answeredQuestions', JSON.stringify(this.answeredQuestion)); 
    
        document.getElementById("questionContainer").style.display = "none";
        document.getElementById("intro").style.display = "block"; 
    
        this.updateButtonStyles();  // Atualiza os botões de "Próximo" e "Anterior"
        this.renderQuestion();  // Exibe a primeira questão ao reiniciar
    }





    updateButtonStyles(){

        const btnPrev = document.getElementById("btnPrev")
        const btnNext = document.getElementById("btnNext")

        const isFirstQuestion = this.currentQuestionIndex === 0;
        const isLastQuestion = this.currentQuestionIndex === this.questions.length - 1;

        btnPrev.disabled = isFirstQuestion; // true or false
        btnNext.disabled = isLastQuestion;

        btnPrev.classList.toggle("disabled", isFirstQuestion);
        btnNext.classList.toggle("disabled", isLastQuestion);
        
    }
    
}

const listQuestions = [
    { 
         questionText: "Qual das opções abaixo é uma linguagem de programação?",
         choices: ["JavaScript", "HTML", "CSS"],
         answer: "JavaScript", 
         Explanation: "JavaScript é uma linguagem de programação usada para criar interatividade nas páginas web." },


    { 
         questionText: "Qual destas opções é um tipo de dado em JavaScript?",
         choices: ["Texto", "Número", "Imagem"], 
         answer: "Número", 
         Explanation: "Em JavaScript, o tipo de dado 'Número' representa valores numéricos, como inteiros ou decimais." },


    { 
        questionText: "Qual destes termos representa um estilo visual para páginas da web?", 
        choices: ["CSS", "JavaScript", "Python"], 
        answer: "CSS", 
        Explanation: "CSS (Cascading Style Sheets) é usado para estilizar páginas web, controlando cores, fontes, e layouts." },


    { 
        questionText: "Qual das opções abaixo é usada para estruturar páginas da web?", 
        choices: ["HTML", "C++", "Swift"], 
        answer: "HTML", 
        Explanation: "HTML (HyperText Markup Language) é a linguagem padrão para criar páginas web, definindo sua estrutura." },

    { 
        questionText: "Qual destas linguagens é usada para programar o comportamento de um site?", 
        choices: ["JavaScript", "Photoshop", "Figma"], 
        answer: "JavaScript", 
        Explanation: "JavaScript é a linguagem usada para programar o comportamento dinâmico de sites, como interações e animações." }
];

new Quiz(listQuestions);