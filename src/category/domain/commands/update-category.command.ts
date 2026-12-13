import { CategoryDescription } from "../value-objetcs/category-description";
import { CategoryName } from "../value-objetcs/category-name";
import { CategoryCreateAt } from '../value-objetcs/category-createAt';
import { CategoryId } from "../value-objetcs/category-id";

export class UpdateCategoryCommand{

constructor(
    public id: CategoryId,
    public name: CategoryName,
    public description: CategoryDescription,
    public categoryCreateAt: CategoryCreateAt
){}

}