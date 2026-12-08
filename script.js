


const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");

const equalButton = document.getElementById("equals");
const clearButton = document.getElementById("clear");
const deleteButton = document.getElementById("delete");

const currentNumber = document.querySelector(".current-number");
const previousNumber = document.querySelector(".previous-number");


let firstNumber = null;
let selectedOperator = null;
let shouldResetDisplay = false;



numberButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const number = button.dataset.number;

        if (shouldResetDisplay) {
            currentNumber.textContent = "";
            shouldResetDisplay = false;
        }

        if (number === "." && currentNumber.textContent.includes(".")) {
            return;
        }

        if (number === "." && currentNumber.textContent === "") {
            currentNumber.textContent = "0";
        }

        if (currentNumber.textContent === "0" && number !== ".") {
            currentNumber.textContent = number;
        } else {
            currentNumber.textContent += number;
        }

    });

});



operatorButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        if (currentNumber.textContent === "") {
            return;
        }

        if (selectedOperator !== null && !shouldResetDisplay) {
            calculate();
        }

        firstNumber = Number(currentNumber.textContent);

        selectedOperator = button.dataset.operator;

        previousNumber.textContent = firstNumber + " " + selectedOperator;

        shouldResetDisplay = true;

    });

});



function calculate() {

    if (firstNumber === null || selectedOperator === null) {
        return;
    }

    const secondNumber = Number(currentNumber.textContent);

    let result;

    switch (selectedOperator) {

        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                currentNumber.textContent = "Error";
                previousNumber.textContent = "";
                firstNumber = null;
                selectedOperator = null;
                shouldResetDisplay = true;
                return;
            }

            result = firstNumber / secondNumber;
            break;

    }

    currentNumber.textContent = String(Number(result.toPrecision(12)));

    previousNumber.textContent = firstNumber + " " + selectedOperator + " " + secondNumber + " =";

    firstNumber = null;
    selectedOperator = null;

    shouldResetDisplay = true;

}



equalButton.addEventListener("click", function() {

    if (shouldResetDisplay) {
        return;
    }

    calculate();

});



clearButton.addEventListener("click", function() {

    currentNumber.textContent = "0";
    previousNumber.textContent = "";

    firstNumber = null;
    selectedOperator = null;

    shouldResetDisplay = false;

});



deleteButton.addEventListener("click", function() {

    if (shouldResetDisplay) {
        return;
    }

    currentNumber.textContent = currentNumber.textContent.slice(0, -1);

    if (currentNumber.textContent === "") {
        currentNumber.textContent = "0";
    }

});



// KEYBOARD SUPPORT

document.addEventListener("keydown", function(event) {

    const key = event.key;

    // Numbers and decimal point
    const numberButton = Array.from(numberButtons).find(function(button) {
        return button.dataset.number === key;
    });

    if (numberButton) {
        numberButton.click();
        return;
    }


    // Operators
    const operatorButton = Array.from(operatorButtons).find(function(button) {
        return button.dataset.operator === key;
    });

    if (operatorButton) {
        operatorButton.click();
        return;
    }


    // Calculate with Enter or =
    if (key === "Enter" || key === "=") {
        event.preventDefault();
        equalButton.click();
    }


    // Clear with Escape
    if (key === "Escape") {
        clearButton.click();
    }


    // Delete with Backspace
    if (key === "Backspace") {
        event.preventDefault();
        deleteButton.click();
    }

});
