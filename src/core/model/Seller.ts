export class Seller {
    constructor(
        public name: string,
        public cpf: string,
        public email: string,
        public phone: string,
        public password: string,
        public DateOfBirth: Date,
        public createdAt: Date,
        public updatedAt: Date
    ) {
    }
}