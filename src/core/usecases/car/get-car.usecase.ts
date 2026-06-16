import type { Car } from "../../model/Car.js";
import type { CarRepository } from "../../repositories/car.repository.js";

export class GetCarUseCase {
    constructor(private carRepository: CarRepository) {}

    async execute(plateNumber: string): Promise<Car | null> {
        return this.carRepository.findByPlateNumber(plateNumber);
    }
}