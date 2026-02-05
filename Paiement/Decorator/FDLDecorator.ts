import { OrderDecorator } from "./OrderDecorator";

export class FDLDecorator extends OrderDecorator {
    override calculateOrder(order: number) {
        const total = super.calculateOrder(order);
        return total + 2.99;
    }
}