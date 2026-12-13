import { PaginationCommand } from "../../../../../../common/domain/commands/pagination.command";
import { CreateSupplierCommand } from "../../../../../domain/commands/create-supplier.command";
import { UpdateSupplierCommand } from "../../../../../domain/commands/update-supplier.command";
import { SupplierRepositoryPort } from "../../../../../domain/ports/output/supplier-repository-port";
import { Supplier } from "../../../../../domain/value-objects/supplier";
import { SupplierAddress } from "../../../../../domain/value-objects/supplier-address";
import { SupplierCity } from "../../../../../domain/value-objects/supplier-city";
import { SupplierContactName } from "../../../../../domain/value-objects/supplier-contact-name";
import { SupplierCreatedAt } from "../../../../../domain/value-objects/supplier-created-at";
import { SupplierId } from "../../../../../domain/value-objects/supplier-id";
import { SupplierName } from "../../../../../domain/value-objects/supplier-name";
import { SupplierPhone } from "../../../../../domain/value-objects/supplier-phone";
import { SupplierPostalCode } from "../../../../../domain/value-objects/supplier-postal-code";

export class InMemorySupplierRepository implements SupplierRepositoryPort {

    private suppliers: Supplier[] = []

    async save(createSupplierCommand: CreateSupplierCommand): Promise<void> {
        const { supplierName, contactName, address, city, postalCode, phone, createdAt } = createSupplierCommand
        const supplier: Supplier = {
            supplierId: new SupplierId((this.suppliers.length + 1).toString()),
            supplierName: new SupplierName(supplierName.value),
            contactName: new SupplierContactName(contactName.value),
            address: new SupplierAddress(address.value),
            city: new SupplierCity(city.value),
            postalCode: new SupplierPostalCode(postalCode.value),
            phone: new SupplierPhone(phone.value),
            createdAt: new SupplierCreatedAt(createdAt.value),

            mapToPrimitive: function (): { supplierId: string; supplierName: string; contactName: string; address: string; city: string; postalCode: string; phone: string; createdAt: Date; } {
                return {
                    supplierId: this.supplierId.value,
                    supplierName: this.supplierName.value,
                    contactName: this.contactName.value,
                    address: this.address.value,
                    city: this.city.value,
                    postalCode: this.postalCode.value,
                    phone: this.phone.value,
                    createdAt: this.createdAt.value
                }
            }
        }

        this.suppliers.push(supplier);
    }




    update(updateSupplierCommand: UpdateSupplierCommand): Promise<void> {
        throw new Error("Method not implemented.");
    }



    async delete(supplierId: SupplierId): Promise<void> {
        this.suppliers = this.suppliers.filter((supplier): boolean => supplier.supplierId.value !== supplierId.value)
    }


    async findOne(supplierId: SupplierId): Promise<Supplier | null> {
        return this.suppliers.find((supplier): boolean => supplier.supplierId.value !== supplierId.value) ?? null
    }


    async findAll(paginationCommand: PaginationCommand): Promise<Supplier[] | null> {
        return this.suppliers
    }
}