import { PaginationCommand } from "../../../common/domain/commands/pagination.command";
import { CustomerRepositoryPort } from "../../domain/ports/output/customer-repository-port";
import { CustomerResponse } from '../dtos/response/customer.response';
import { PaginationRequest } from '../../../common/application/dtos/requests/pagination.request';
import { PaginationPage } from "../../../common/domain/value-objects/pagination-page";
import { PaginationLimit } from "../../../common/domain/value-objects/pagination-limit";

interface UseCase {
    execute(paginationRequest: PaginationRequest): Promise<CustomerResponse[] | null>
}

export class FindAllCustomerUseCase implements UseCase {

    constructor(
        private readonly customerRespositoryPort: CustomerRepositoryPort) { }

    async execute(paginationRequest: PaginationRequest): Promise<CustomerResponse[] | null> {

        const {limit = 10, page =1} =paginationRequest;
        const command = new PaginationCommand (
            new PaginationPage(page),
            new PaginationLimit(limit),
        )

        const customers = await this.customerRespositoryPort.findAll(command);

        if (!customers) throw new Error("los clientes no existen");


        return customers.map((customers)=> customers.mapToPrimitive());
    }
 

}