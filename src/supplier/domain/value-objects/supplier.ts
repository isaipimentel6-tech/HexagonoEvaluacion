import { SupplierContactName } from "./supplier-contact-name";
import { SupplierId } from "./supplier-id";
import { SupplierName } from "./supplier-name";
import { SupplierAddress } from './supplier-address';
import { SupplierCity } from "./supplier-city";
import { SupplierPostalCode } from "./supplier-postal-code";
import { SupplierPhone } from "./supplier-phone";
import { SupplierCreatedAt } from "./supplier-created-at";

export class Supplier {

    public supplierId: SupplierId;
    public supplierName: SupplierName;
    public contactName: SupplierContactName;
    public address: SupplierAddress;
    public city: SupplierCity;
    public postalCode: SupplierPostalCode;
    public phone: SupplierPhone;
    public createdAt: SupplierCreatedAt;

    constructor(

        supplierId: SupplierId,
        supplierName: SupplierName,
        contactName: SupplierContactName,
        address: SupplierAddress,
        city: SupplierCity,
        postalCode: SupplierPostalCode,
        phone: SupplierPhone,
        createdAt: SupplierCreatedAt


    ) {  
        this.supplierId = supplierId;
        this.supplierName = supplierName;
        this.contactName = contactName;
        this.address = address;
        this.city = city;
        this.postalCode = postalCode;
        this.phone = phone;
        this.createdAt = createdAt;
    }

    public mapToPrimitive() {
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