import type { Seller } from "../../model/Seller.js";
import type { SellerRepository } from "../../repositories/seller.repository.js";

export class UpdateSellerUseCase {
    constructor(private sellerRepository: SellerRepository) {}

    async execute(seller: Seller): Promise<void> {
        await this.sellerRepository.update(seller);
    }
}
