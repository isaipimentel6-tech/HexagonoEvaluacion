import { CreateCategoryCommand } from "../../commands/create-category.command";
import { UpdateCategoryCommand } from "../../commands/update-category.command";
import { Category } from "../../value-objetcs/category";
import { CategoryId } from '../../value-objetcs/category-id';
import { PaginationCommand } from "../../../../common/domain/commands/pagination.command";

export abstract class CategoryRepositoryPort {

    abstract save(createCategoryCommand: CreateCategoryCommand): Promise<void>;
    abstract update(updateCategoryCommand: UpdateCategoryCommand): Promise<void>;
    abstract delete(categoryId: CategoryId): Promise<void>;
    abstract findOneById(categoryId: CategoryId): Promise<Category | null>;
    abstract findAll(paginationCommand: PaginationCommand ): Promise<Category[] | null>;

}