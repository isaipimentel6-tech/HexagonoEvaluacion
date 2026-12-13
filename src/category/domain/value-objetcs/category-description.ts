
export class CategoryDescription {

    public value: string;
    constructor(

        value: string

    ) {
        this.value = value;
    }

    private validate(): void {
        if (!this.value) throw new Error("description de la categoria es requerido")
        if (this.value.length < 3) throw new Error("description de la categoria es invalido")
    }

}