import type { Car } from "../model/Car.js";

export interface CarRepository {
    create(car: Car): Promise<void>;
    findByPlateNumber(plateNumber: string): Promise<Car | null>;
    findAll(): Promise<Car[]>;
    update(car: Car): Promise<void>;
    delete(plateNumber: string): Promise<void>;
}

