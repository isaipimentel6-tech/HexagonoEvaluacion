export class CustomerPostalCode{

    public value: string;
    constructor(
        value: string

    ) {
        this.value = value;
        this.validate;
    }

    private validate(): void {
        if (!this.value) throw new Error("Codigo postal del cliente es requerido");
        if (this.value.length < 3) throw new Error("Codigo postal del cliente es muy corto");
    }


}