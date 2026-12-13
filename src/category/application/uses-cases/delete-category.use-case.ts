import { CategoryRepositoryPort } from '../../domain/ports/output/category-repository.port';
import { CategoryId } from '../../domain/value-objetcs/category-id';

interface UseCase {
    excecute(categoryId: string): Promise<void>
}

export class DeleteCategoryUseCase implements UseCase{

    constructor(
        private readonly categoryRepositoryPort: CategoryRepositoryPort
    ) { }

    async excecute(categoryId : string): Promise<void> {
        
        
        return this.categoryRepositoryPort.delete( new CategoryId(categoryId))
    }

}