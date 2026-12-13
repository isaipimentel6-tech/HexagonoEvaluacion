import { CustomerRepositoryPort } from "../../domain/ports/output/customer-repository-port";
import { CustomerId } from "../../domain/value-objects/customer-id";
import { CustomerResponse } from "../dtos/response/customer.response";

interface UseCase {
    excute(customerId: string): Promise<CustomerResponse | null>
}

export class FindOneCustomerUseCase implements UseCase {

    constructor(
        private readonly customerRespositoryPort: CustomerRepositoryPort) { }

    async excute(customerId: string): Promise<CustomerResponse | null> {

        const customer = await this.customerRespositoryPort.findOne(new CustomerId(customerId));

        if (!customer) throw new Error("Cliente no existe");


        return customer.mapToPrimitive();
    }


}