export class EmployeeFirstName {

    public value: string;
    constructor(
        value: string

    ) {
        this.value = value;
        this.validate;
    }

    private validate(): void {
        if (!this.value) throw new Error("Nombre empleado es requerido");
        if (this.value.length < 3) throw new Error("Nombre del empleado invalido");
    }


}