export interface CreateOrderDto {
    id: string;
    customerCpf: string;
    carPlateNumber: string;
    sellerCpf: string;
    rentalStartDate: string;
    rentalEndDate: string;
    totalPrice: number;
}
