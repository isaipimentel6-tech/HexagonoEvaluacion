import { PaginationRequest } from "../../../../../common/application/dtos/requests/pagination.request";
import { CreateEmployeeRequest } from "../../../../application/dtos/requests/create-employee.request";
import { UpdateEmployeeRequest } from "../../../../application/dtos/requests/update-employee.request";
import { CreateEmployeeUseCase } from "../../../../application/uses-cases/create-employee.use-case";
import { DeleteEmployeeUseCase } from "../../../../application/uses-cases/delete-employee.use-case";
import { FindAllEmployeeUseCase } from "../../../../application/uses-cases/find-all-employee.use-case";
import { FindOneEmployeeUseCase } from "../../../../application/uses-cases/find-one-employee.use-case";
import { UpdateEmployeeUseCase } from "../../../../application/uses-cases/update-employee.use-case";
import { Request, Response } from "express";


export class EmployeeController {
    constructor(
        private readonly createEmployeeUseCase: CreateEmployeeUseCase,
        private readonly updateEmployeeUseCase: UpdateEmployeeUseCase,
        private readonly deleteEmployeeUseCase: DeleteEmployeeUseCase,
        private readonly findOneEmployeeUseCase: FindOneEmployeeUseCase,
        private readonly findAllEmployeeUseCase: FindAllEmployeeUseCase
    ) { }

    create = (req: Request, res: Response): void => {

        const [error, createEmployeeRequest] = CreateEmployeeRequest.validate(req.body)

        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //*Use Case 
        this.createEmployeeUseCase.execute(createEmployeeRequest!)
            .then((employee) => res.status(201).json(employee))
            .catch((err) => res.json(err))
    }




    update = (req: Request, res: Response): void => {

        const [error, createEmployeeRequest] = UpdateEmployeeRequest.validate(req.body)

        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //*Use Case 
        this.updateEmployeeUseCase.excecute(createEmployeeRequest!)
            .then((employee) => res.status(200).json(employee))
            .catch((err) => res.json(err))
    }



    delete = (req: Request, res: Response): void => {


        //*Use Case 
        this.deleteEmployeeUseCase.excecute(req.params.id as string)
            .then((employee) => res.status(201).json(employee))
            .catch((err) => res.json(err))
    }



    findOne = (req: Request, res: Response): void => {

        //*Use Case 
        this.findOneEmployeeUseCase.excute(req.params.id as string)
            .then((employee) => res.status(200).json(employee))
            .catch((err) => res.json(err))
    }

    findAll = (req: Request, res: Response): void => {
            const [error, paginationRequest] = PaginationRequest.validate(req.query)
    
            if (error) {
                res.status(400).json({ error, status: 400 })
                return;
            }
    
            //*Use Case 
            this.findAllEmployeeUseCase.execute(paginationRequest!)
                .then((employee) => res.status(200).json(employee))
                .catch((err) => res.json(err))
        }
}

