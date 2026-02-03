let screen = document.getElementById('result');

// 1. Adds numbers to the screen
function addNumber(num) {
    screen.value += num;
}

// 2. Adds operators to the screen
function addOperator(op) {
    screen.value += " " + op + " ";
}

// 3. Delete logic
function deleteDigit() {
    screen.value = screen.value.trim().slice(0, -1).trim();
}

// 4. THE EQUAL LOGIC
function solve() {
    // Split the string by spaces (e.g., "10 + 5" becomes ["10", "+", "5"])
    let parts = screen.value.split(" ");
    
    let a = Number(parts[0]);
    let operator = parts[1];
    let b = Number(parts[2]);

    let finalResult = 0;

    // Directing to the specific methods
    if (operator === "+") {
        finalResult = add(a, b);
    } else if (operator === "-") {
        finalResult = subtract(a, b);
    } else if (operator === "*") {
        finalResult = multiply(a, b);
    } else if (operator === "/") {
        finalResult = divide(a, b);
    }

    screen.value = finalResult;
}

// --- SEPARATE MATH METHODS ---

function add(num1, num2) {
    return num1 + num2;
}

function subtract(num1, num2) {
    return num1 - num2;
}

function multiply(num1, num2) {
    return num1 * num2;
}

function divide(num1, num2) {
    if (num2 === 0) return "Error";
    return num1 / num2;
}