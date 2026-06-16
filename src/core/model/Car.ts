export class Car {
    constructor(
        public model: string,
        public year: number,
        public color: string,
        public price: number,
        public gearType: 'manual' | 'automatic',
        public fuelType: 'petrol' | 'diesel' | 'electric' | 'hybrid',
        public mileage: number,
        public plateNumber: string
    ) {}
}