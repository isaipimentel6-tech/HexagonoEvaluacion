import { CategoryCreateAt } from "./category-createAt";
import { CategoryDescription } from "./category-description";
import { CategoryId } from "./category-id";
import { CategoryName } from "./category-name";

export class Category {


    public id: CategoryId;
    public name: CategoryName;
    public description: CategoryDescription;
    public createAt: CategoryCreateAt;


    constructor(
        id: CategoryId,
        name: CategoryName,
        description: CategoryDescription,
        createAt: CategoryCreateAt
    ) {

        this.id = id;
        this.name = name;
        this.description = description;
        this.createAt = createAt;
    }


    public mapToPrimitive() {
        return {
            id: this.id.value,
            name: this.name.value,
            description: this.description.value,
            createAt: this.createAt.value
        }
    }






}