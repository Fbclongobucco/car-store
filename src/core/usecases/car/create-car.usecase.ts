import type { Car } from "../../model/Car.js";
import type { CarRepository } from "../../repositories/car.repository.js";

export class CreateCarUseCase {
    constructor(private carRepository: CarRepository) {}

    async execute(car: Car): Promise<void> {
        await this.carRepository.create(car);
    }
}