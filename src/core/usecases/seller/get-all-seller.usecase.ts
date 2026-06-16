import type { Seller } from "../../model/Seller.js";
import type { SellerRepository } from "../../repositories/seller.repository.js";

export class GetAllSellersUseCase {
    constructor(private sellerRepository: SellerRepository) {}

    async execute(): Promise<Seller[]> {
        return this.sellerRepository.findAll();
    }
}
