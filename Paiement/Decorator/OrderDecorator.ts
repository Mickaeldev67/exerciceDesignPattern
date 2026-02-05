import { CalculatorInterface } from "../Interface/CalculatorInterface";

export abstract class OrderDecorator implements CalculatorInterface {
    protected calculator: CalculatorInterface;

    constructor(calculator: CalculatorInterface) {
        this.calculator = calculator;
    }

    calculateOrder(order: number): number {
        return this.calculator.calculateOrder(order);
    }
}