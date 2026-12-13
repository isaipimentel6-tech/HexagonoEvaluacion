
export class CategoryId {

    public value: string;
    constructor(
        value: string

    ) {
        this.value = value;
        this.validate;
    }

    private validate(): void {
        if (!this.value) throw new Error("id de la categoria es requerido");
        if (this.value.length < 5) throw new Error("id de la categoria es muy corto");
    }


}