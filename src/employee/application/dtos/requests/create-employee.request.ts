
export class CreateEmployeeRequest {

    constructor(
        public lastName: string,
        public firstName: string,
        public birthDate: Date,
        public photo: string,
        public note: string,
        public createdAt: Date

    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, CreateEmployeeRequest | undefined] {
        const { lastName, firstName, birthDate, photo, note, createdAt } = data;

        if (!lastName) return ["Apellido del empleado es requerido", undefined];
        if (!firstName) return ["Nombre del empleado es requerido", undefined];
        if (!birthDate) return ["Fecha de nacimiento del empleado es requerido", undefined];
        if (!photo) return ["Foto del empleado es requerido", undefined];
        if (!note) return ["Nota del empleado es requerido", undefined];
        if (!createdAt) return ["Fecha es requerida", undefined];

        return [undefined, new CreateEmployeeRequest(lastName, firstName, birthDate, photo, note, createdAt)]
    }
}