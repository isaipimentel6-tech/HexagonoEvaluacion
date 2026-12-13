import { PaginationRequest } from "../../../../../common/application/dtos/requests/pagination.request";
import { CreateSupplierRequest } from "../../../../application/dtos/requests/create-supplier.request";
import { UpdateSupplierRequest } from "../../../../application/dtos/requests/update-supplier.request";
import { CreateSupplierUseCase } from "../../../../application/uses-cases/create-supplier.use-case";
import { DeleteSupplierUseCase } from "../../../../application/uses-cases/delete-supplier.use-case";
import { FindAllSupplierUseCase } from "../../../../application/uses-cases/find-all-supplier.use-case";
import { FindOneSupplierUseCase } from "../../../../application/uses-cases/find-one-supplier.use-case";
import { UpdateSupplierUseCase } from "../../../../application/uses-cases/update-supplier.use-case";
import { Request, Response } from "express";

export class SupplierController {
    constructor(
        private readonly createSupplierUseCase: CreateSupplierUseCase,
        private readonly updateSupplierUseCase: UpdateSupplierUseCase,
        private readonly deleteSupplierUseCase: DeleteSupplierUseCase,
        private readonly findOneSupplierUseCase: FindOneSupplierUseCase,
        private readonly findAllSupplierUseCase: FindAllSupplierUseCase
    ) { }

    create = (req: Request, res: Response): void => {

        const [error, createSupplierRequest] = CreateSupplierRequest.validate(req.body)

        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //*Use Case 
        this.createSupplierUseCase.execute(createSupplierRequest!)
            .then((supplier) => res.status(201).json(supplier))
            .catch((err) => res.json(err))
    }




    update = (req: Request, res: Response): void => {

        const [error, createSupplierRequest] = UpdateSupplierRequest.validate(req.body)

        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //*Use Case 
        this.updateSupplierUseCase.execute(createSupplierRequest!)
            .then((supplier) => res.status(200).json(supplier))
            .catch((err) => res.json(err))
    }



    delete = (req: Request, res: Response): void => {


        //*Use Case 
        this.deleteSupplierUseCase.excecute(req.params.id as string)
            .then((supplier) => res.status(201).json(supplier))
            .catch((err) => res.json(err))
    }



    findOne = (req: Request, res: Response): void => {

        //*Use Case 
        this.findOneSupplierUseCase.excute(req.params.id as string)
            .then((supplier) => res.status(200).json(supplier))
            .catch((err) => res.json(err))
    }

    findAll = (req: Request, res: Response): void => {
        const [error, paginationRequest] = PaginationRequest.validate(req.query)

        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //*Use Case 
        this.findAllSupplierUseCase.execute(paginationRequest!)
            .then((supplier) => res.status(200).json(supplier))
            .catch((err) => res.json(err))
    }
}

