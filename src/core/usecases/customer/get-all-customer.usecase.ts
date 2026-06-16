import type { Customer } from "../../model/Customer.js";
import type { CustomerRepository } from "../../repositories/customer.repository.js";

export class GetAllCustomersUseCase {
    constructor(private customerRepository: CustomerRepository) {}

    async execute(): Promise<Customer[]> {
        return this.customerRepository.findAll();
    }
}
