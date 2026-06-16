import type { Seller } from "../../model/Seller.js";
import type { SellerRepository } from "../../repositories/seller.repository.js";

export class CreateSellerUseCase {
    constructor(private sellerRepository: SellerRepository) {}

    async execute(seller: Seller): Promise<void> {
        await this.sellerRepository.create(seller);
    }
}
