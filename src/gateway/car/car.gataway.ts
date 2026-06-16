import type { CarRepository } from "../../core/repositories/car.repository.js";

export class CarGateway {
    constructor(private carRepository: CarRepository) {
    }

    async createCar( ): Promise<void> {
    }
}