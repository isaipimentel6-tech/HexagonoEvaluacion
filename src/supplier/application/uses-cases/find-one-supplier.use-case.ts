import { SupplierRepositoryPort } from "../../domain/ports/output/supplier-repository-port";
import { SupplierId } from "../../domain/value-objects/supplier-id";
import { SupplierResponse } from "../dtos/responses/supplier.response";

interface UseCase {
    excute(supplierId: string): Promise<SupplierResponse | null>
}

export class FindOneSupplierUseCase implements UseCase {

    constructor(
        private readonly supplierRespositoryPort: SupplierRepositoryPort) { }

    async excute(supplierId: string): Promise<SupplierResponse | null> {

        const supplier = await this.supplierRespositoryPort.findOne(new SupplierId(supplierId));

        if (!supplier) throw new Error("Proveedor no existe");


        return supplier.mapToPrimitive();
    }


}