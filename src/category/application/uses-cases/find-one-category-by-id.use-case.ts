import { CategoryRepositoryPort } from '../../domain/ports/output/category-repository.port';
import { CategoryId } from '../../domain/value-objetcs/category-id';
import { CategoryResponse } from "../dtos/response/category.response";


interface UseCase {
    excute(categoryId: string): Promise<CategoryResponse | null>
}

export class FindOneCategoryByIdUseCase implements UseCase {

    constructor(
        private readonly categoryRespositoryPort: CategoryRepositoryPort) { }

    async excute(categoryId: string): Promise<CategoryResponse | null> {

        const category = await this.categoryRespositoryPort.findOneById(new CategoryId(categoryId));

        if (!category) throw new Error("categoria no existe");


        return category.mapToPrimitive();
    }


}