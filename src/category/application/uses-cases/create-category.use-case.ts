import { CreateUserRequest } from '../../../user/application/dtos/requests/create-user.request';
import { CreateCategoryRequest } from '../dtos/requests/create-category.request';
import { CategoryRepositoryPort } from '../../domain/ports/output/category-repository.port';
import { CreateCategoryCommand } from '../../domain/commands/create-category.command';
import { CategoryName } from '../../domain/value-objetcs/category-name';
import { CategoryDescription } from '../../domain/value-objetcs/category-description';
import { CategoryCreateAt } from '../../domain/value-objetcs/category-createAt';

interface UseCase {
    execute(createategoryRequest: CreateCategoryRequest): Promise<void>
}
export class CreateCategoryUseCase implements UseCase {

    constructor(
        private readonly categoryRepositoryPort: CategoryRepositoryPort
    ) { }

    async execute(createCategoryRequest: CreateCategoryRequest): Promise<void> {
        const { name, description, createAt } = createCategoryRequest;

        const command = new CreateCategoryCommand(
            new CategoryName(name),
            new CategoryDescription(description),
            new CategoryCreateAt(createAt)
        )
        return this.categoryRepositoryPort.save(command)
    }






}