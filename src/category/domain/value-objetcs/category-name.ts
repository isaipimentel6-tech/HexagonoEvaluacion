
export class CategoryName {

    public value: string;
    constructor(

        value: string

    ) {
        this.value = value;
    }

    private validate(): void {
        if (!this.value) throw new Error("nombre de la categoria es requerido")
        if (this.value.length < 3) throw new Error("nombre de la categoria es invalido")
    }

}