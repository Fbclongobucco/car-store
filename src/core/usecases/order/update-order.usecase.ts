import type { Order } from "../../model/Order.js";
import type { OrderRepository } from "../../repositories/order.repository.js";

export class UpdateOrderUseCase {
    constructor(private orderRepository: OrderRepository) {}

    async execute(order: Order): Promise<void> {
        await this.orderRepository.update(order);
    }
}
