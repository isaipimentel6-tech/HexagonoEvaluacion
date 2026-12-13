export class SupplierPhone {

    public value: string;
    constructor(
        value: string

    ) {
        this.value = value;
        this.validate;
    }

    private validate(): void {
        if (!this.value) throw new Error("Telefono del proveedor es requerida");
        if (this.value.length < 3) throw new Error("Telefono del proveedor es muy corto");
    }


}