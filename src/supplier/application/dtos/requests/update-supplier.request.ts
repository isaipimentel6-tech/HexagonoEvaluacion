
export class UpdateSupplierRequest {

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

    static validate(data: { [key: string]: any }): [string | undefined, UpdateSupplierRequest | undefined] {
        const { supplierId, supplierName, contactName, address, city, postalCode, phone, createdAt } = data;

       
        if (!supplierId) return ["Id del proveedor es requerido", undefined];
        if (!supplierName) return ["Nombre del proveedor es requerido", undefined];
        if (!contactName) return ["Contacto del proveedor es requerido", undefined];
        if (!address) return ["Direccion del proveedor es requerido", undefined];
        if (!city) return ["Ciudad del proveedor es requerido", undefined];
        if (!postalCode) return ["Codigo postal del proveedor es requerido", undefined];
        if (!phone) return ["Telefono del proveedor es requerido", undefined];
        if (!createdAt) return ["Fecha es requerida", undefined];

        return [undefined, new UpdateSupplierRequest(supplierId, supplierName, contactName, address, city, postalCode, phone, createdAt)]
    }
}