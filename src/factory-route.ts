import { Router } from "express"
import { UserRoute } from "./core/user/infrastructure/adapters/input/routes/user.route";
import { AuthRoute } from "./core/auth/infrastructure/adapters/input/routes/auth.route";
import { CustomerRoute } from "./customer/infrastructure/adapters/input/routes/customer.route";
import { EmployeeRoute } from "./employee/infrastructure/adapters/input/routes/employee.route";
import { SupplierRoute } from "./supplier/infrastructure/adapters/input/routes/supplier.route";
import { CategoryRoute } from "./category/infrastructure/adapters/input/routes/category.route";

export class FactoryRoute {
    constructor(
        private readonly userRoute: UserRoute,
        private readonly authRoute: AuthRoute,
        private readonly customerRoute: CustomerRoute,
        private readonly employeeRoute: EmployeeRoute,
        private readonly supplierRoute: SupplierRoute,
        private readonly categoryRoute: CategoryRoute,
    ) { }

    get router() {
        const router = Router();

        router.use("/users", this.userRoute.router);
        router.use("/auth", this.authRoute.router);
        router.use("/customer", this.customerRoute.router);
        router.use("/employee", this.employeeRoute.router);
        router.use("/supplier", this.supplierRoute.router);
        router.use("/category", this.categoryRoute.router);

        
        return router;
    }
}