export class EmployeePhoto {

    public value: string;
    constructor(
        value: string

    ) {
        this.value = value;
        this.validate;
    }

    private validate(): void {
        if (!this.value) throw new Error("Foto del empleado es requerida");
        if (this.value.length < 5) throw new Error("Foto del empleado invalida");
    }


}