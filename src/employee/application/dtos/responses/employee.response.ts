export class EmployeeResponse {

    constructor(
        public lastName: string,
        public firstName: string,
        public birthDate: Date,
        public photo: string,
        public note: string,
        public createdAt: Date

    ) { }


}


