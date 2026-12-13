export class CustomerCreatedAt {

    public value: Date;
    constructor(

        value: Date

    ) {
        this.value = value;
    }

    private validate(): void {
        if (!this.value) throw new Error(" fecha es requerida")
        if (this.value instanceof Date) throw new Error("fecha invalida")

    }

}