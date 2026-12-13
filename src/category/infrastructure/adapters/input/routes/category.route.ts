import { Router } from "express"
import { CategoryController } from "../controllers/category.controller"


export class CategoryRoute {

    constructor(
        private readonly categoryController: CategoryController
    ) { }

    get router() {
        const router = Router()

        router.post("/", this.categoryController.create)
        router.put("/", this.categoryController.update)
        router.delete("/:id", this.categoryController.delete)
        router.get("/:id", this.categoryController.findOne)
        router.get("/", this.categoryController.findAll)


        return router;
    }
}