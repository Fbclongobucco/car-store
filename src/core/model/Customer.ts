export class Customer {
    constructor(
        public name: string,
        public cpf: string,
        public email: string,
        public phone: string,
        public password: string,
        public DateOfBirth: Date,
        public createdAt: Date = new Date(),
        public updatedAt: Date = new Date()
    ) {
    }
}