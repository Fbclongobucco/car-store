
import type { Customer } from "../model/Customer.js";

export interface CustomerRepository {
	create(customer: Customer): Promise<void>;
	findByCpf(cpf: string): Promise<Customer | null>;
	findAll(): Promise<Customer[]>;
	update(customer: Customer): Promise<void>;
	delete(cpf: string): Promise<void>;
}
