import type { Customer } from "../../model/Customer.js";
import type { CustomerRepository } from "../../repositories/customer.repository.js";

export class UpdateCustomerUseCase {
    constructor(private customerRepository: CustomerRepository) {}

    async execute(customer: Customer): Promise<void> {
        await this.customerRepository.update(customer);
    }
}
