export class SupplierAddress {

    public value: string;
    constructor(
        value: string

    ) {
        this.value = value;
        this.validate;
    }

    private validate(): void {
        if (!this.value) throw new Error("Direccion proveedor es requerido");
        if (this.value.length < 5) throw new Error("Direccion del proveedor invalida");
    }


}