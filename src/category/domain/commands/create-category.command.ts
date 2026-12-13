import { CategoryDescription } from "../value-objetcs/category-description";
import { CategoryName } from "../value-objetcs/category-name";
import { CategoryCreateAt } from '../value-objetcs/category-createAt';

export class CreateCategoryCommand{

constructor(
    public name: CategoryName,
    public description: CategoryDescription,
    public createAt: CategoryCreateAt
){}

}