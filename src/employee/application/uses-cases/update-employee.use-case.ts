import { UpdateEmployeeCommand } from "../../domain/commands/update-employee.command"
import { EmployeeRepositoryPort } from "../../domain/ports/output/employee-repository-port"
import { EmployeeBirthDate } from "../../domain/value-objects/employee-birth-date"
import { EmployeeCreatedAt } from "../../domain/value-objects/employee-created-at"
import { EmployeeFirstName } from "../../domain/value-objects/employee-first-name"
import { EmployeeId } from "../../domain/value-objects/employee-id"
import { EmployeeLastName } from "../../domain/value-objects/employee-last-name"
import { EmployeeNote } from "../../domain/value-objects/employee-note"
import { EmployeePhoto } from "../../domain/value-objects/employee-photo"
import { UpdateEmployeeRequest } from "../dtos/requests/update-employee.request"

interface UseCase {
    excecute(updateEmployeeRequest: UpdateEmployeeRequest): Promise<void>
}

export class UpdateEmployeeUseCase implements UseCase{

    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort
    ) { }

    async excecute(updateEmployeeRequest: UpdateEmployeeRequest): Promise<void> {
        const { employeeId, lastName, firstName, birthDate, photo, note, createdAt } = updateEmployeeRequest
        const command = new UpdateEmployeeCommand(
            new EmployeeId(employeeId),
            new EmployeeLastName(lastName),
                        new EmployeeFirstName(firstName),
                        new EmployeeBirthDate(birthDate),
                        new EmployeePhoto(photo),
                        new EmployeeNote(note),
                        new EmployeeCreatedAt(createdAt)
        )
        return this.employeeRepositoryPort.update(command)
    }

}