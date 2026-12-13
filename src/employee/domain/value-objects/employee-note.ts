export class EmployeeNote {

    public value: string;
    constructor(
        value: string

    ) {
        this.value = value;
        this.validate;
    }

    private validate(): void {
        if (!this.value) throw new Error("Nota trabajador es requerida");
        if (this.value.length < 3) throw new Error("Nota invalida");
    }


}