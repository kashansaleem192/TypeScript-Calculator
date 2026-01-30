import * as readline from "readline";

import { Calculator } from "./Calculator";
import { handleCommand } from "./Command";

const calc = new Calculator();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "Calc> ",
});

console.log("🧮 TypeScript CLI Calculator");
console.log("Commands: add 5, subtract 2, multiply 3, divide 2, result, clear, exit");

rl.prompt();

rl.on("line", (line: string) => {
  const response = handleCommand(line.trim(), calc);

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
