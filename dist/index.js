"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline"));
const Calculator_1 = require("./Calculator");
const Command_1 = require("./Command");
const calc = new Calculator_1.Calculator();
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Calc> ",
});
console.log("🧮 TypeScript CLI Calculator");
console.log("Commands: add 5, subtract 2, multiply 3, divide 2, result, clear, exit");
rl.prompt();
rl.on("line", (line) => {
    const response = (0, Command_1.handleCommand)(line.trim(), calc);
    if (response === "exit") {
        rl.close();
        return;
    }
    console.log(response);
    rl.prompt();
}).on("close", () => {
    console.log("Calculator closed. Bye 👋");
    process.exit(0);
});
//# sourceMappingURL=index.js.map