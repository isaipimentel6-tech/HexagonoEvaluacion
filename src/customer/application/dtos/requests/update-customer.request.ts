
export class UpdateCustomerRequest {


    constructor(
        public id: string,
        public name: string,
        public customerName: string,
        public contactName: string,
        public address: string,
        public city: string,
        public postalCode: string,
        public country: string,
        public createdAt: Date
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, UpdateCustomerRequest | undefined] {
        const { id, name, customerName, contactName, address, city, postalCode, country, createdAt } = data;

        if (!id) return ["Id es requerido", undefined];
        if (!name) return ["Name es requerido", undefined];
        if (!customerName) return ["Name del cliente es requerido", undefined];
        if (!contactName) return ["Contacto del cliente es requerido", undefined];
        if (!address) return ["Direccion del cliente es requerido", undefined];
        if (!city) return ["Ciudad del cliente es requerido", undefined];
        if (!postalCode) return ["Codigo postal del cliente es requerido", undefined];
        if (!country) return ["Pais del cliente es requerido", undefined];
        if (!createdAt) return ["Fecha es requerida", undefined];

        return [undefined, new UpdateCustomerRequest(id, name, customerName, contactName, address, city, postalCode, country, createdAt)]
    }
}