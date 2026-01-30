"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Calculator = void 0;
class Calculator {
    constructor() {
        this.currentValue = 0;
    }
    add(num) {
        this.currentValue += num;
    }
    subtract(num) {
        this.currentValue -= num;
    }
    multiply(num) {
        this.currentValue *= num;
    }
    divide(num) {
        if (num === 0)
            throw new Error("Cannot divide by zero");
        this.currentValue /= num;
    }
    clear() {
        this.currentValue = 0;
    }
    getResult() {
        return this.currentValue;
    }
}
exports.Calculator = Calculator;
//# sourceMappingURL=Calculator.js.map