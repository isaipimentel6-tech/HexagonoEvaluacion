import { CreateEmployeeCommand } from "../../domain/commands/create-employee.command";
import { EmployeeRepositoryPort } from "../../domain/ports/output/employee-repository-port";
import { EmployeeBirthDate } from "../../domain/value-objects/employee-birth-date";
import { EmployeeCreatedAt } from "../../domain/value-objects/employee-created-at";
import { EmployeeFirstName } from "../../domain/value-objects/employee-first-name";
import { EmployeeLastName } from "../../domain/value-objects/employee-last-name";
import { EmployeeNote } from "../../domain/value-objects/employee-note";
import { EmployeePhoto } from "../../domain/value-objects/employee-photo";
import { CreateEmployeeRequest } from "../dtos/requests/create-employee.request";

interface UseCase {
    execute(createEmployeeRequest: CreateEmployeeRequest): Promise<void>
}
export class CreateEmployeeUseCase implements UseCase {

    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort
    ) { }

    async execute(createEmployeeRequest: CreateEmployeeRequest): Promise<void> {
        const {lastName, firstName, birthDate, photo, note, createdAt } = createEmployeeRequest;

        const command = new CreateEmployeeCommand(
            new EmployeeLastName(lastName),
            new EmployeeFirstName(firstName),
            new EmployeeBirthDate(birthDate),
            new EmployeePhoto(photo),
            new EmployeeNote(note),
            new EmployeeCreatedAt(createdAt)
        )
        return this.employeeRepositoryPort.save(command)
    }






}