import type { Order } from "../../model/Order.js";
import type { OrderRepository } from "../../repositories/order.repository.js";

export class CreateOrderUseCase {
    constructor(private orderRepository: OrderRepository) {}

    async execute(order: Order): Promise<void> {
        await this.orderRepository.create(order);
    }
}
