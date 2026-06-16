import type { Seller } from "../../model/Seller.js";
import type { SellerRepository } from "../../repositories/seller.repository.js";

export class GetSellerUseCase {
    constructor(private sellerRepository: SellerRepository) {}

    async execute(cpf: string): Promise<Seller | null> {
        return this.sellerRepository.findByCpf(cpf);
    }
}
