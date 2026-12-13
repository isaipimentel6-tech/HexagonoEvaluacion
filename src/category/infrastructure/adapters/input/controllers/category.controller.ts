import { Request, Response } from "express"
import { CreateCategoryUseCase } from '../../../../application/uses-cases/create-category.use-case';
import { CreateCategoryRequest } from "../../../../application/dtos/requests/create-category.request";
import { UpdateCategoryRequest } from '../../../../application/dtos/requests/update-category.request';
import { UpdateCategoryUseCase } from '../../../../application/uses-cases/update-category.use-case';
import { DeleteCategoryUseCase } from "../../../../application/uses-cases/delete-category.use-case";
import { FindOneCategoryByIdUseCase } from "../../../../application/uses-cases/find-one-category-by-id.use-case";
import { FindAllCategoryUseCase } from "../../../../application/uses-cases/find-all-category.use-case";
import { PaginationRequest } from "../../../../../common/application/dtos/requests/pagination.request";


export class CategoryController {
    constructor(
        private readonly createCategoryUseCase: CreateCategoryUseCase,
        private readonly updateCategoryUseCase: UpdateCategoryUseCase,
        private readonly deleteCategoryUseCase: DeleteCategoryUseCase,
        private readonly findOneByIdCategoryUseCase: FindOneCategoryByIdUseCase,
        private readonly findAllCategoryUseCase: FindAllCategoryUseCase
    ) { }

    create = (req: Request, res: Response): void => {

        const [error, createCategoryRequest] = CreateCategoryRequest.validate(req.body)

        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //*Use Case 
        this.createCategoryUseCase.execute(createCategoryRequest!)
            .then((category) => res.status(201).json(category))
            .catch((err) => res.json(err))
    }




    update = (req: Request, res: Response): void => {

        const [error, createCategoryRequest] = UpdateCategoryRequest.validate(req.body)

        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //*Use Case 
        this.updateCategoryUseCase.excecute(createCategoryRequest!)
            .then((category) => res.status(200).json(category))
            .catch((err) => res.json(err))
    }



    delete = (req: Request, res: Response): void => {


        //*Use Case 
        this.deleteCategoryUseCase.excecute(req.params.id as string)
            .then((category) => res.status(201).json(category))
            .catch((err) => res.json(err))
    }



    findOne = (req: Request, res: Response): void => {

        //*Use Case 
        this.findOneByIdCategoryUseCase.excute(req.params.id as string)
            .then((category) => res.status(200).json(category))
            .catch((err) => res.json(err))
    }

    findAll = (req: Request, res: Response): void => {
        const [error, paginationRequest] = PaginationRequest.validate(req.query)

        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //*Use Case 
        this.findAllCategoryUseCase.execute(paginationRequest!)
            .then((category) => res.status(200).json(category))
            .catch((err) => res.json(err))
    }
}

