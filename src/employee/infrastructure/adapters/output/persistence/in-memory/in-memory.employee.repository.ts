import { PaginationCommand } from "../../../../../../common/domain/commands/pagination.command";
import { CreateEmployeeCommand } from "../../../../../domain/commands/create-employee.command";
import { UpdateEmployeeCommand } from "../../../../../domain/commands/update-employee.command";
import { EmployeeRepositoryPort } from "../../../../../domain/ports/output/employee-repository-port";
import { Employee } from "../../../../../domain/value-objects/employee";
import { EmployeeBirthDate } from "../../../../../domain/value-objects/employee-birth-date";
import { EmployeeCreatedAt } from "../../../../../domain/value-objects/employee-created-at";
import { EmployeeFirstName } from "../../../../../domain/value-objects/employee-first-name";
import { EmployeeId } from "../../../../../domain/value-objects/employee-id";
import { EmployeeLastName } from "../../../../../domain/value-objects/employee-last-name";
import { EmployeeNote } from "../../../../../domain/value-objects/employee-note";
import { EmployeePhoto } from "../../../../../domain/value-objects/employee-photo";

export class InMemoryEmployeeRepository implements EmployeeRepositoryPort {

    private employees: Employee[] = []

    async save(createEmployeeCommand: CreateEmployeeCommand): Promise<void> {
        const { firstName, lastName, birthDate, photo, note, createdAt } = createEmployeeCommand
        const employee: Employee = {
            employeeId: new EmployeeId((this.employees.length + 1).toString()),
            lastName: new EmployeeLastName(lastName.value),
            firstName: new EmployeeFirstName(firstName.value),
            birthDate: new EmployeeBirthDate(birthDate.value),
            photo: new EmployeePhoto(photo.value),
            note: new EmployeeNote(note.value),
            createdAt: new EmployeeCreatedAt(createdAt.value),

            mapToPrimitive: function (): { employeeId: string; firstName: string; lastName: string; birthDate: Date; photo: string; note: string; createdAt: Date; } {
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

        this.employees.push(employee);
    }




    update(updateEmployeeCommand: UpdateEmployeeCommand): Promise<void> {
        throw new Error("Method not implemented.");
    }



    async delete(employeeId: EmployeeId): Promise<void> {
        this.employees = this.employees.filter((employee): boolean => employee.employeeId.value !== employeeId.value)
    }


    async findOne(employeeId: EmployeeId): Promise<Employee | null> {
        return this.employees.find((employee): boolean => employee.employeeId.value !== employeeId.value) ?? null
    }


    async findAll(paginationCommand: PaginationCommand): Promise<Employee[] | null> {
        return this.employees
    }
}