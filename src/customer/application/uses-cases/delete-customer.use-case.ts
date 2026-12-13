import { CustomerRepositoryPort } from "../../domain/ports/output/customer-repository-port"
import { CustomerId } from "../../domain/value-objects/customer-id"

interface UseCase {
    excecute(customerId: string): Promise<void>
}

export class DeleteCustomerUseCase implements UseCase{

    constructor(
        private readonly customerRepositoryPort: CustomerRepositoryPort
    ) { }

    async excecute(customerId : string): Promise<void> {
        
        
        return this.customerRepositoryPort.delete( new CustomerId(customerId))
    }

}