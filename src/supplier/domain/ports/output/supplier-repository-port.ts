import { PaginationCommand } from "../../../../common/domain/commands/pagination.command";
import { CreateSupplierCommand } from "../../commands/create-supplier.command";
import { Supplier } from "../../value-objects/supplier";
import { SupplierId } from "../../value-objects/supplier-id";

export abstract class SupplierRepositoryPort {

    abstract save(createSupplierCommand: CreateSupplierCommand): Promise<void>;
    abstract update(updateSupplierCommand: CreateSupplierCommand): Promise<void>;
    abstract delete(supplierId: SupplierId): Promise<void>;
    abstract findOne(supplierId: SupplierId): Promise<Supplier | null>;
    abstract findAll(paginationCommand: PaginationCommand ): Promise<Supplier[] | null>;

}

