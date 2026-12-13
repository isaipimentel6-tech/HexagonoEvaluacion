import { EmployeeRepositoryPort } from "../../domain/ports/output/employee-repository-port";
import { EmployeeId } from "../../domain/value-objects/employee-id";
import { EmployeeResponse } from "../dtos/responses/employee.response";

interface UseCase {
    excute(employeeId: string): Promise<EmployeeResponse | null>
}

export class FindOneEmployeeUseCase implements UseCase {

    constructor(
        private readonly employeeRespositoryPort: EmployeeRepositoryPort) { }

    async excute(employeeId: string): Promise<EmployeeResponse | null> {

        const employee = await this.employeeRespositoryPort.findOne(new EmployeeId(employeeId));

        if (!employee) throw new Error("Cliente no existe");


        return employee.mapToPrimitive();
    }


}