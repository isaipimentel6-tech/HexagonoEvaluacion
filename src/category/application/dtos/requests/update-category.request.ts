
export class UpdateCategoryRequest {


    constructor(
        public id: string,
        public name: string,
        public description: string,
        public createAt: Date
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, UpdateCategoryRequest | undefined] {
        const { id, name, description, createAt } = data;

        if (!id) return ["Id es requerido", undefined];
        if (!name) return ["Name es requerido", undefined];
        if (!description) return ["Description es requerido", undefined];
        if (!createAt) return ["Fecha es requerida", undefined];

        return [undefined, new UpdateCategoryRequest(id, name, description, createAt)]
    }
}