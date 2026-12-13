import { PaginationRequest } from "../../../common/application/dtos/requests/pagination.request";
import { PaginationCommand } from "../../../common/domain/commands/pagination.command";
import { PaginationLimit } from "../../../common/domain/value-objects/pagination-limit";
import { PaginationPage } from "../../../common/domain/value-objects/pagination-page";
import { SupplierRepositoryPort } from "../../domain/ports/output/supplier-repository-port";
import { SupplierResponse } from "../dtos/responses/supplier.response";

interface UseCase {
    execute(paginationRequest: PaginationRequest): Promise<SupplierResponse[] | null>
}

export class FindAllSupplierUseCase implements UseCase {

    constructor(
        private readonly supplierRespositoryPort: SupplierRepositoryPort) { }

    async execute(paginationRequest: PaginationRequest): Promise<SupplierResponse[] | null> {

        const {limit = 10, page =1} =paginationRequest;
        const command = new PaginationCommand (
            new PaginationPage(page),
            new PaginationLimit(limit),
        )

        const suppliers = await this.supplierRespositoryPort.findAll(command);

        if (!suppliers) throw new Error("los proveedores no existen");


        return suppliers.map((suppliers)=> suppliers.mapToPrimitive());
    }
 

}