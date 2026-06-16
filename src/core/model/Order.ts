import type { Car } from "./Car.js";
import type { Customer } from "./Customer.js";
import type { Seller } from "./Seller.js";

export class Order {
    constructor(
        public id: string,
        public customer: Customer,
        public car: Car,
        public seller: Seller,
        public rentalStartDate: Date,
        public rentalEndDate: Date,
        public totalPrice: number,
        public createdAt: Date = new Date(),
        public updatedAt: Date = new Date()
    ) {}
}