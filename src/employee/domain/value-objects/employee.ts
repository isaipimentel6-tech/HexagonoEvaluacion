import { EmployeeLastName } from "./employee-last-name";
import { EmployeeId } from "./employee-id";
import { EmployeeFirstName } from "./employee-first-name";
import { EmployeeBirthDate } from "./employee-birth-date";
import { EmployeeCreatedAt } from "./employee-created-at";
import { EmployeePhoto } from "./employee-photo";
import { EmployeeNote } from "./employee-note";


export class Employee {

    public employeeId: EmployeeId;
    public lastName: EmployeeLastName;
    public firstName: EmployeeFirstName;
    public birthDate: EmployeeBirthDate;
    public photo: EmployeePhoto;
    public note: EmployeeNote;
    public createdAt: EmployeeCreatedAt;


    constructor(

        employeeId: EmployeeId,
        lastName: EmployeeLastName,
        firstName: EmployeeFirstName,
        birthDate: EmployeeBirthDate,
        photo: EmployeePhoto,
        note: EmployeeNote,
        createdAt: EmployeeCreatedAt


    ) {
        this.employeeId = employeeId;
        this.lastName = lastName;
        this.firstName = firstName;
        this.birthDate = birthDate;
        this.photo = photo;
        this.note = note;
        this.createdAt = createdAt;

    }

    public mapToPrimitive() {
        return {
            employeeId: this.employeeId.value,
            lastName: this.lastName.value,
            firstName: this.firstName.value,
            birthDate: this.birthDate.value,
            photo: this.photo.value,
            note: this.note.value,
            createdAt: this.createdAt.value

        }
    }

}