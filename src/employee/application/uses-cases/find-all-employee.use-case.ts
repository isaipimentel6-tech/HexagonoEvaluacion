import { PaginationRequest } from "../../../common/application/dtos/requests/pagination.request";
import { PaginationCommand } from "../../../common/domain/commands/pagination.command";
import { PaginationLimit } from "../../../common/domain/value-objects/pagination-limit";
import { PaginationPage } from "../../../common/domain/value-objects/pagination-page";
import { EmployeeRepositoryPort } from "../../domain/ports/output/employee-repository-port";
import { EmployeeResponse } from "../dtos/responses/employee.response";

interface UseCase {
    execute(paginationRequest: PaginationRequest): Promise<EmployeeResponse[] | null>
}

export class FindAllEmployeeUseCase implements UseCase {

    constructor(
        private readonly employeeRespositoryPort: EmployeeRepositoryPort) { }

   async execute(paginationRequest: PaginationRequest): Promise<EmployeeResponse[] | null> {
   
           const {limit = 10, page =1} =paginationRequest;
           const command = new PaginationCommand (
               new PaginationPage(page),
               new PaginationLimit(limit),
           )
           
        const employees = await this.employeeRespositoryPort.findAll(command);

        if (!employees) throw new Error("Los emoleados no existen");


        return employees.map((employees)=> employees.mapToPrimitive());
    }


}