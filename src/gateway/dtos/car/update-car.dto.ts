export interface UpdateCarDto {
    plateNumber: string;
    model?: string;
    year?: number;
    color?: string;
    price?: number;
    gearType?: 'manual' | 'automatic';
    fuelType?: 'petrol' | 'diesel' | 'electric' | 'hybrid';
    mileage?: number;
}
