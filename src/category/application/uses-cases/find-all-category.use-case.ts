import { PaginationRequest } from '../../../common/application/dtos/requests/pagination.request';
import { PaginationCommand } from '../../../common/domain/commands/pagination.command';
import { PaginationLimit } from '../../../common/domain/value-objects/pagination-limit';
import { PaginationPage } from '../../../common/domain/value-objects/pagination-page';
import { PaginationDto } from '../../../common/dtos/pagination.dto';
import { CategoryRepositoryPort } from '../../domain/ports/output/category-repository.port';
import { CategoryId } from '../../domain/value-objetcs/category-id';
import { CategoryResponse } from "../dtos/response/category.response";

   
interface UseCase {
    execute(paginationRequest: PaginationRequest): Promise<CategoryResponse[] | null>
}

export class FindAllCategoryUseCase implements UseCase {

    constructor(
        private readonly categoryRespositoryPort: CategoryRepositoryPort) { }

    async execute(paginationRequest: PaginationRequest): Promise<CategoryResponse[] | null> {
    
            const {limit = 10, page =1} =paginationRequest;
            const command = new PaginationCommand (
                new PaginationPage(page),
                new PaginationLimit(limit),
            )

        const categories = await this.categoryRespositoryPort.findAll(command);

        if (!categories) throw new Error("categoria no existe");


        return categories.map((categories)=> categories.mapToPrimitive());
    }


}