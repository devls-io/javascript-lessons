const intro = document.getElementById("intro")
const btnIntro = document.getElementById("btn-intro")
const questionContainer = document.getElementById("questionContainer")
const question = document.getElementById("question")
const alternativeList = document.getElementById("alternative-list")
const buttonPrev = document.getElementById("btnPrev")
const buttonNext = document.getElementById("btnNext")

localStorage.clear()

// 1º Passo - Esconder a intro ao clicar no botão de inicio
btnIntro.addEventListener("click", () => {
    intro.style.display = "none"
    questionContainer.style.display = "block"
})

// 2º Passo - Criar as perguntas
const listQuestions = [
    {
        questionText: "Qual das opções abaixo é uma linguagem de programação?",
        choices: ["JavaScript", "HTML", "CSS"],
        answer: "JavaScript",
        Explanation: "JavaScript é uma linguagem de programação usada para criar interatividade nas páginas web."
    },
    {
        questionText: "Qual destas opções é um tipo de dado em JavaScript?",
        choices: ["Texto", "Número", "Imagem"],
        answer: "Número",
        Explanation: "Em JavaScript, o tipo de dado 'Número' representa valores numéricos, como inteiros ou decimais."
    },
    {
        questionText: "Qual destes termos representa um estilo visual para páginas da web?",
        choices: ["CSS", "JavaScript", "Python"],
        answer: "CSS",
        Explanation: "CSS (Cascading Style Sheets) é usado para estilizar páginas web, controlando cores, fontes, e layouts."
    },
    {
        questionText: "Qual das opções abaixo é usada para estruturar páginas da web?",
        choices: ["HTML", "C++", "Swift"],
        answer: "HTML",
        Explanation: "HTML (HyperText Markup Language) é a linguagem padrão para criar páginas web, definindo sua estrutura."
    },
    {
        questionText: "Qual destas linguagens é usada para programar o comportamento de um site?",
        choices: ["JavaScript", "Photoshop", "Figma"],
        answer: "JavaScript",
        Explanation: "JavaScript é a linguagem usada para programar o comportamento dinâmico de sites, como interações e animações."
    }
]

let correctAnswers = 0
let currentQuestionIndex = 0;

// Carregar o estado das respostas do localStorage, se existir
let answeredQuestions = JSON.parse(localStorage.getItem('answeredQuestions')) || listQuestions.map(() => false);

function renderQuestion() {
    alternativeList.innerHTML = "";

    let item = listQuestions[currentQuestionIndex];
    question.innerHTML = item.questionText;

    item.choices.forEach((choice, index) => {
        const li = document.createElement("li");
        const buttonChoice = document.createElement("button");

        buttonChoice.innerHTML = choice;

        // Desabilitar os botões já respondidos
        if (answeredQuestions[currentQuestionIndex]) {
            buttonChoice.disabled = true;
        } else {
            buttonChoice.addEventListener("click", () => validateAnswer(buttonChoice, item.answer, index));
        }

        li.appendChild(buttonChoice);
        alternativeList.appendChild(li);
    });

    updateButtonStyles();
}

function validateAnswer(selectedButton, correctAnswer, index) {
    const buttons = alternativeList.querySelectorAll("button");

    // Desabilitar todos os botões após a resposta
    buttons.forEach((btn) => btn.disabled = true);

    // Verifica se a resposta está correta
    if (selectedButton.innerHTML === correctAnswer) {
        selectedButton.style.backgroundColor = "green";
        selectedButton.style.color = "white";
        correctAnswers++;
    } else {
        selectedButton.style.backgroundColor = "red";
        selectedButton.style.color = "white";

        // Destacar a resposta correta
        buttons.forEach((btn) => {
            if (btn.innerHTML === correctAnswer) {
                btn.style.backgroundColor = "green";
                btn.style.color = "white";
            }
        });
    }

    // Marca a pergunta como respondida
    answeredQuestions[currentQuestionIndex] = true;

    // Salva o estado das respostas no localStorage
    localStorage.setItem('answeredQuestions', JSON.stringify(answeredQuestions));

    // Verifica se todas as questões foram respondidas
    if (answeredQuestions.every((answered) => answered)) {
        const buttonShowScore = document.createElement("button");
        buttonShowScore.innerHTML = "Ver Pontuação";
        buttonShowScore.addEventListener("click", showResult);
        questionContainer.appendChild(buttonShowScore);

        buttonNext.disabled = true
        buttonPrev.disabled = true
    }
}

renderQuestion();

// Botão Next para avançar para a próxima pergunta
buttonNext.addEventListener("click", () => {
    if (currentQuestionIndex < listQuestions.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
    } 
});

// Botão Prev para voltar à pergunta anterior
buttonPrev.addEventListener("click", () => {
    if (currentQuestionIndex > 0) {
        
        currentQuestionIndex--;
        renderQuestion();
    } 
        
    
});

function showResult() {
    // Esconder a área de perguntas
    questionContainer.style.display = "none";

    // Criar a tela de resultado
    const resultContainer = document.createElement("div");
    resultContainer.classList.add("result-container"); // Adiciona a classe para estilizar
    resultContainer.style.textAlign = "center";

    resultContainer.innerHTML = `
        <p>Você acertou ${correctAnswers} de ${listQuestions.length} questões!</p>
    `;

    // Exibir as explicações das questões
    const explanationContainer = document.createElement("div");
    explanationContainer.classList.add("explanation-container");

    listQuestions.forEach((question) => {
        const explanationElement = document.createElement("p");
        explanationElement.classList.add("explanation");

        explanationElement.innerHTML = `
            <span class="question-text"><strong>${question.questionText}</strong></span><br>
            <span class="correct-answer">Resposta correta: ${question.answer}</span><br>
            <span class="explanation-text">Explicação: ${question.Explanation}</span><br><br><hr>
        `;
        explanationContainer.appendChild(explanationElement);
    });

    // Adicionar as explicações à tela de resultado
    resultContainer.appendChild(explanationContainer);

    // Adicionar a tela de resultado à página
    document.body.appendChild(resultContainer);
}

function updateButtonStyles() {
    // Desabilitar o botão "Anterior" na primeira pergunta
    if (currentQuestionIndex === 0) {
        buttonPrev.disabled = true;
        buttonPrev.classList.add("disabled-button");  // Adiciona a classe para o botão "Anterior"
    } else {
        buttonPrev.disabled = false;
        buttonPrev.classList.remove("disabled-button");
    }

    // Desabilitar o botão "Próxima" na última pergunta
    if (currentQuestionIndex === listQuestions.length - 1) {
        buttonNext.disabled = true;
        buttonNext.classList.add("disabled-button");  // Adiciona a classe para o botão "Próxima"
    } else {
        buttonNext.disabled = false;
        buttonNext.classList.remove("disabled-button");
    }
}


