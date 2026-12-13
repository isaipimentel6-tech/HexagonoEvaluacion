import { CategoryRepositoryPort } from '../../domain/ports/output/category-repository.port';
import { UpdateCategoryRequest } from '../dtos/requests/update-category.request';
import { UpdateCategoryCommand } from '../../domain/commands/update-category.command';
import { CategoryName } from '../../domain/value-objetcs/category-name';
import { CategoryDescription } from '../../domain/value-objetcs/category-description';
import { CategoryCreateAt } from '../../domain/value-objetcs/category-createAt';
import { CategoryId } from '../../domain/value-objetcs/category-id';

interface UseCase {
    excecute(updateCategoryRequest: UpdateCategoryRequest): Promise<void>
}

export class UpdateCategoryUseCase implements UseCase{

    constructor(
        private readonly categoryRepositoryPort: CategoryRepositoryPort
    ) { }

    async excecute(updateCategoryRequest: UpdateCategoryRequest): Promise<void> {
        const { id, name, description, createAt } = updateCategoryRequest
        const command = new UpdateCategoryCommand(
            new CategoryId(id),
            new CategoryName(name),
            new CategoryDescription(description),
            new CategoryCreateAt(createAt)
        )
        return this.categoryRepositoryPort.update(command)
    }

}