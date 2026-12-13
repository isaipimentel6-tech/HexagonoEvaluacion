import { PaginationCommand } from "../../../../../../common/domain/commands/pagination.command";
import { CreateCategoryCommand } from "../../../../../domain/commands/create-category.command";
import { UpdateCategoryCommand } from "../../../../../domain/commands/update-category.command";
import { CategoryRepositoryPort } from "../../../../../domain/ports/output/category-repository.port";
import { Category } from "../../../../../domain/value-objetcs/category";
import { CategoryCreateAt } from "../../../../../domain/value-objetcs/category-createAt";
import { CategoryDescription } from "../../../../../domain/value-objetcs/category-description";
import { CategoryId } from "../../../../../domain/value-objetcs/category-id";
import { CategoryName } from "../../../../../domain/value-objetcs/category-name";


export class inMemoryCategoryRepository implements CategoryRepositoryPort {

    private categories: Category[] = []

    async save(createCategoryCommand: CreateCategoryCommand): Promise<void> {
        const { name, description, createAt } = createCategoryCommand
        const category: Category = {
            id: new CategoryId((this.categories.length + 1).toString()),
            name: new CategoryName(name.value),
            description: new CategoryDescription(description.value),
            createAt: new CategoryCreateAt(createAt.value),
            mapToPrimitive: function (): { id: string; name: string; description: string; createAt: Date; } {
                return {
                    id: this.id.value,
                    name: this.name.value,
                    description: this.description.value,
                    createAt: this.createAt.value
                }
            }
        }

        this.categories.push(category);
    }


    update(updateCategoryCommand: UpdateCategoryCommand): Promise<void> {
        throw new Error("Method not implemented.");
    }
    async delete(categoryId: CategoryId): Promise<void> {
        this.categories = this.categories.filter((category): boolean => category.id.value !== categoryId.value)
    }


    async findOneById(categoryId: CategoryId): Promise<Category | null> {
        return this.categories.find((category): boolean => category.id.value !== categoryId.value) ?? null
    }


    async findAll(paginationCommand: PaginationCommand): Promise<Category[] | null> {
        return this.categories
    }
}  