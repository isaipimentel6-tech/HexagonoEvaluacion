export class SupplierContactName {

    public value: string;
    constructor(
        value: string

    ) {
        this.value = value;
        this.validate;
    }

    private validate(): void {
        if (!this.value) throw new Error("Nombre del contacto es requerido");
        if (this.value.length < 5) throw new Error("Nombre de contacto muy corto");
    }
}