import { EmployeeRepositoryPort } from "../../domain/ports/output/employee-repository-port"
import { EmployeeId } from "../../domain/value-objects/employee-id"

interface UseCase {
    excecute(employeeId: string): Promise<void>
}

export class DeleteEmployeeUseCase implements UseCase{

    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort
    ) { }

    async excecute(employeeId : string): Promise<void> {
        
        
        return this.employeeRepositoryPort.delete( new EmployeeId(employeeId))
    }

}