export class Calculator {
  private currentValue: number = 0;

  add(num: number): void {
    this.currentValue += num;
  }

  subtract(num: number): void {
    this.currentValue -= num;
  }

  multiply(num: number): void {
    this.currentValue *= num;
  }

  divide(num: number): void {
    if (num === 0) throw new Error("Cannot divide by zero");
    this.currentValue /= num;
  }

  clear(): void {
    this.currentValue = 0;
  }

  getResult(): number {
    return this.currentValue;
  }
}
