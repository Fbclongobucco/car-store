import type { Order } from "../../model/Order.js";
import type { OrderRepository } from "../../repositories/order.repository.js";

export class GetOrderUseCase {
    constructor(private orderRepository: OrderRepository) {}

    async execute(id: string): Promise<Order | null> {
        return this.orderRepository.findById(id);
    }
}
