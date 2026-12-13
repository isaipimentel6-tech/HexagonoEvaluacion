export class CustomerCountry {

    public value: string;
    constructor(
        value: string

    ) {
        this.value = value;
        this.validate;
    }

    private validate(): void {
        if (!this.value) throw new Error("Pais del cliente es requerida");
        if (this.value.length < 3) throw new Error("Pais del cliente es muy corto");
    }


}