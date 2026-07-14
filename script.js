// Variables
let operand1 = null;
let operand2 = null;
let operator = null;
let startingNewNumber = false;

// References to DOM elements
const calculatorScreen = document.querySelector(".calculator-screen");
const allButtons = document.querySelectorAll(".calc-button");
const numButtons = document.querySelectorAll(".number");

function add(num1, num2) {
    console.log("debug: " + num1 + " + " + num2);
    return num1 + num2;
}

function subtract(num1, num2) {
    console.log("debug: " + num1 + " - " + num2);
    return num1 - num2;
}


function multiply(num1, num2) {
    console.log("debug: " + num1 + " * " + num2);
    return num1 * num2;
}

function divide(num1, num2) {
    if(num2 == 0) {
        return "Error"
    }
    console.log(num1 + " / " + num2);
    return num1 / num2;
}

function operate(num1, num2, operator) {
    switch(operator) {
        case "+":
            return add(num1, num2);
            break;
        case "-":
            return subtract(num1, num2);
            break;
        case "*":
            return multiply(num1, num2);
            break;
        case "/":
            return divide(num1, num2);
            break;
        default:
            console.log("Unknown operation");
    }
}

// Helper functions for the multiply and divide by symbol
function getOperatorSymbol(buttonText) {
    // If it is a multiply/divide symbol, then return their arithmetic equivalent
    if(buttonText === "×") { return "*" }
    if(buttonText === "÷") { return "/"}

    // Otherwise, just return the normal operator.
    return buttonText;
}

// Event listener for number button clicks
allButtons.forEach((button) => {
    button.addEventListener("click", () => {
        if(button.classList.contains("number")) {
            // If an operator button has just been clicked, then
            if(startingNewNumber) {
                // Set the text content of the screen to the first number button pressed
                calculatorScreen.textContent = button.textContent;
                // Set starting new number to false
                startingNewNumber = false;
            }
            else {
                // If the number is not new, then we just append the content of the number button pressed.
                calculatorScreen.textContent += button.textContent;
            }
        }
        else if(button.classList.contains("binary-op")) {
            /* */
            // Grab the current number inside of the calculator screen
            const screenValue = parseFloat(calculatorScreen.textContent);

            // If the first operand is null, then first assign the operand1 with the correct number and operator
            if(operand1 === null) {
                operand1 = screenValue;
            }

            // Chaining
            else if(!startingNewNumber) {
                operand2 = screenValue;
                operand1 = operate(operand1, operand2, operator)
                calculatorScreen.textContent = String(operand1)
            }
            operator = getOperatorSymbol(button.textContent);
            startingNewNumber = true;

        }
        else if(button.classList.contains("clear")) {
            // Clears out the calculator screen
            clearCalculator();
        }

        else if(button.classList.contains("equals")) {
            // If incomplete, then display incorrect text and then clear the operator
            if(operator === null || startingNewNumber) {
                calculatorScreen.textContent = "Incomplete operation."
                clearCalculator();
            }

            // Grab operand 2 and perform the operation
            operand2 = parseFloat(calculatorScreen.textContent);
            operand1 = operate(operand1, operand2, operator);
            calculatorScreen.textContent = String(operand1);

            // Set operator to null and set the starting new number to true for chaining
            operator = null;
            startingNewNumber = true;
        }

        else if(button.classList.contains("decimal-point")) {

        }
    });
});

// Helper functions
function clearCalculator() {
    calculatorScreen.textContent = "";
    operand1 = null;
    operand2 = null;
    operator = null;
    startingNewNumber = false;
}
