const display = document.querySelector("#currentInput");
const buttons = document.querySelectorAll("button");
const clearButton = document.querySelector("#clear");

let currentInput = "";
let previousInput = "";
let operator = "";
let resultCalculated = false;

function updateDisplay() {
    display.textContent = previousInput + (operator ? ` ${operator} ` : '') + currentInput || "0"; // Exibe "0" se não houver entrada
}

function handleNumber(value) {
    if (resultCalculated) {
        currentInput = value;
        resultCalculated = false;
    } else {
        currentInput += value;
    }
    updateDisplay();
}

function handleOperator(value) {
    if (currentInput === "" && previousInput === "") return;

    if (operator && currentInput === "") {
        operator = value;    
    } else {
        if (currentInput !== "") {
            if(previousInput !== "") {
                previousInput = operate(previousInput, currentInput, operator); 
            } else {
                previousInput = currentInput;
            }
            currentInput = ""; 
        }

        operator = value; 
    }
    resultCalculated = false;
    updateDisplay(); 
}


function handleEqual() {
    if (previousInput && currentInput && operator) {
        currentInput = operate(previousInput, currentInput, operator);
        previousInput = "";
        operator = "";
        resultCalculated = true;
        updateDisplay();
    }
}


function operate(a, b, op) {
    a = parseFloat(a);
    b = parseFloat(b);

    const operations = {
        "+": (a, b) => a + b,
        "-": (a, b) => a - b,
        "*": (a, b) => a * b,
        "/": (a, b) => b !== 0 ? a / b : "Erro divisão por 0"
    };

    let result = operations[op] ? operations[op](a, b) : "";
    // operations["+"](3, 4); // Isso vai retornar 7

    if (typeof result === "number") {
        result = parseFloat(result.toFixed(2)); // arredonda para duas casas decimais
    }

    return result;
}

function handleClear() {
    currentInput = "";
    previousInput = "";
    operator = "";
    resultCalculated = false;
    updateDisplay();
}

function handleBackspace() {
    currentInput = currentInput.slice(0, -1); 
    updateDisplay();
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.getAttribute("data-value");

        if (value >= "0" && value <= "9") handleNumber(value);
        if (value === ".") {
            if (!currentInput.includes(".")) handleNumber(value);
        }
        if (["+", "-", "*", "/"].includes(value)) handleOperator(value);
        if (value === "=") handleEqual();
        if (value === "C") handleClear();
        if (value === "backspace") handleBackspace();
    });
});




document.addEventListener("keydown", (e) => {
    const key = e.key;

    if ((key >= "0" && key <= "9") || key === "." || key === "+" || key === "-" || key === "*" || key === "/") {
        document.querySelector(`[data-value="${key}"]`)?.click(); 
    }

    if (key === "Enter") {
        document.querySelector('[data-value="="]')?.click();
    }
    if (key === "Backspace") {
        document.querySelector('[data-value="backspace"]')?.click();
    }
    if (key === "Escape") {
        document.querySelector('[data-value="C"]')?.click();
    }
});
