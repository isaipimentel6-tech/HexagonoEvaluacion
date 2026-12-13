export class CustomerId {

    public value: string;
    constructor(
        value: string

    ) {
        this.value = value;
        this.validate;
    }

    private validate(): void {
        if (!this.value) throw new Error("id del customer es requerido");
        if (this.value.length < 5) throw new Error("id muy corto");
    }


}