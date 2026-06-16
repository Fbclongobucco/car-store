
import type { Seller } from "../model/Seller.js";

export interface SellerRepository {
	create(seller: Seller): Promise<void>;
	findByCpf(cpf: string): Promise<Seller | null>;
	findAll(): Promise<Seller[]>;
	update(seller: Seller): Promise<void>;
	delete(cpf: string): Promise<void>;
}
