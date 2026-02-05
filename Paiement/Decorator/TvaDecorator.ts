import { OrderDecorator } from "./OrderDecorator";

export class TvaDecorator extends OrderDecorator {
    override calculateOrder(order: number) {
        const total = super.calculateOrder(order);
        return total * 1.24;
    }
}