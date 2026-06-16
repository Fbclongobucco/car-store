import type { Customer } from "../../model/Customer.js";
import type { CustomerRepository } from "../../repositories/customer.repository.js";

export class GetCustomerUseCase {
    constructor(private customerRepository: CustomerRepository) {}

    async execute(cpf: string): Promise<Customer | null> {
        return this.customerRepository.findByCpf(cpf);
    }
}
