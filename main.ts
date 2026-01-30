// @ts-ignore
const prompt = require("prompt-sync")();


// Function to get number input from user
function getNumberInput(message: string): number {
    const input = prompt(message);
    const num = Number(input);
    if (isNaN(num)) {
        console.log("Invalid number, please try again.");
        return getNumberInput(message); // recursion until valid
    }
    return num;
}

// Function to get operator
function getOperator(): string {
    const op = prompt("Enter operation (+, -, *, /): ");
    if (!["+","-","*","/"].includes(op)) {
        console.log("Invalid operator, please select one of +, -, *, /");
        return getOperator();
    }
    return op;
}

// Calculator logic
function calculate(x: number, y: number, op: string): number | null {
    switch(op) {
        case "+": return x + y;
        case "-": return x - y;
        case "*": return x * y;
        case "/": 
            if (y === 0) {
                console.log("Division by zero is not allowed!");
                return null;
            }
            return x / y;
        default: return null;
    }
}

// Main CLI function
function main() {
    console.log("=== Welcome to TypeScript CLI Calculator ===");
    const x = getNumberInput("Enter first number: ");
    const y = getNumberInput("Enter second number: ");
    const op = getOperator();
    const result = calculate(x, y, op);
    if (result !== null) {
        console.log(`Result: ${x} ${op} ${y} = ${result}`);
    }
}

// Run the program
main();

export {};
