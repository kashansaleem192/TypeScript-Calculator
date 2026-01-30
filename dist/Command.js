"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleCommand = handleCommand;
function handleCommand(input, calc) {
    const [command, value] = input.split(" ");
    const num = Number(value);
    try {
        switch (command.toLowerCase()) {
            case "add":
                calc.add(num);
                return `Added ${num}`;
            case "sub":
            case "subtract":
                calc.subtract(num);
                return `Subtracted ${num}`;
            case "mul":
            case "multiply":
                calc.multiply(num);
                return `Multiplied by ${num}`;
            case "div":
            case "divide":
                calc.divide(num);
                return `Divided by ${num}`;
            case "result":
                return `Current Result: ${calc.getResult()}`;
            case "clear":
                calc.clear();
                return "Calculator cleared";
            case "exit":
                return "exit";
            default:
                return "Unknown command";
        }
    }
    catch (err) {
        return `Error: ${err.message}`;
    }
}
//# sourceMappingURL=Command.js.map