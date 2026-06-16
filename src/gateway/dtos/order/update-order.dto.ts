export interface UpdateOrderDto {
    id: string;
    customerCpf?: string;
    carPlateNumber?: string;
    sellerCpf?: string;
    rentalStartDate?: string;
    rentalEndDate?: string;
    totalPrice?: number;
}
