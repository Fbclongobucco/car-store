import type { Order } from "../../model/Order.js";
import type { OrderRepository } from "../../repositories/order.repository.js";

export class GetAllOrdersUseCase {
    constructor(private orderRepository: OrderRepository) {}

    async execute(): Promise<Order[]> {
        return this.orderRepository.findAll();
    }
}
