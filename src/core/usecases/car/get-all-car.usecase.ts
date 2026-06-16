import type { Car } from "../../model/Car.js";
import type { CarRepository } from "../../repositories/car.repository.js";

export class GetAllCarsUseCase {
    constructor(private carRepository: CarRepository) {}

    async execute(): Promise<Car[]> {
        return this.carRepository.findAll();
    }
}