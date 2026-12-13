
export class CreateCategoryRequest {

    constructor(
        public name: string,
        public description: string,
        public createAt: Date
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, CreateCategoryRequest | undefined] {
        const { name, description, createAt } = data;

        if (!name) return ["Name es requerido", undefined];
        if (!description) return ["Description es requerido", undefined];
        if (!createAt) return ["Fecha es requerid", undefined];

        return [undefined, new CreateCategoryRequest(name, description, createAt)]
    }
}