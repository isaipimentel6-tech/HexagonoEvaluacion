export class SupplierResponse {

    constructor(
        public supplierId: string,
        public supplierName: string,
        public contactName: string,
        public address: string,
        public city: string,
        public postalCode: string,
        public phone: string,
        public createdAt: Date

    ) { }


}


