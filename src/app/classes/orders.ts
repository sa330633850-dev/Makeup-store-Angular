export class Orders {
    constructor(
        public OrderId: number,
        public OrderDate: Date = new Date(),
        public UserId: number,
        public TotalAmount: number

    ) { }
}
