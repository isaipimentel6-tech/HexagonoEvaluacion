import { PaginationRequest } from "../../../../../common/application/dtos/requests/pagination.request";
import { CreateCustomerRequest } from "../../../../application/dtos/requests/create-customer.request";
import { UpdateCustomerRequest } from "../../../../application/dtos/requests/update-customer.request";
import { CreateCustomerUseCase } from "../../../../application/uses-cases/create-customer.use-case";
import { DeleteCustomerUseCase } from "../../../../application/uses-cases/delete-customer.use-case";
import { FindAllCustomerUseCase } from "../../../../application/uses-cases/find-all-customer.use-case";
import { FindOneCustomerUseCase } from "../../../../application/uses-cases/find-one-customer.use-case";
import { UpdateCustomerUseCase } from "../../../../application/uses-cases/update-customer.use-case";
import { Request, Response } from "express";

export class CustomerController {
    constructor(
        private readonly createCustomerUseCase: CreateCustomerUseCase,
        private readonly updateCustomerUseCase: UpdateCustomerUseCase,
        private readonly deleteCustomerUseCase: DeleteCustomerUseCase,
        private readonly findOneCustomerUseCase: FindOneCustomerUseCase,
        private readonly findAllCustomerUseCase: FindAllCustomerUseCase
    ) { }

    create = (req: Request, res: Response): void => {

        const [error, createCustomerRequest] = CreateCustomerRequest.validate(req.body)

        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //*Use Case 
        this.createCustomerUseCase.execute(createCustomerRequest!)
            .then((customer) => res.status(201).json(customer))
            .catch((err) => res.json(err))
    }




    update = (req: Request, res: Response): void => {

        const [error, createCustomerRequest] = UpdateCustomerRequest.validate(req.body)

        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //*Use Case 
        this.updateCustomerUseCase.excecute(createCustomerRequest!)
            .then((customer) => res.status(200).json(customer))
            .catch((err) => res.json(err))
    }



    delete = (req: Request, res: Response): void => {


        //*Use Case 
        this.deleteCustomerUseCase.excecute(req.params.id as string)
            .then((customer) => res.status(201).json(customer))
            .catch((err) => res.json(err))
    }



    findOne = (req: Request, res: Response): void => {

        //*Use Case 
        this.findOneCustomerUseCase.excute(req.params.id as string)
            .then((customer) => res.status(200).json(customer))
            .catch((err) => res.json(err))
    }

    findAll = (req: Request, res: Response): void => {
        const [error, paginationRequest] = PaginationRequest.validate(req.query)

        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //*Use Case 
        this.findAllCustomerUseCase.execute(paginationRequest!)
            .then((customer) => res.status(200).json(customer))
            .catch((err) => res.json(err))
    }
}

