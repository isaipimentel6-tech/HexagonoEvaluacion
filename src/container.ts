import { MongoConfig } from "./common/infrastructure/config/mongo.config";
import { BcryptPasswordHasherAdapter } from "./common/infrastructure/adapters/output/security/bcrypt-password-hasher.adapter";
import { JwtGenerateAdapter } from "./common/infrastructure/adapters/output/security/jwt-generate.adapter";
import { FactoryRoute } from "./factory-route";
import { AppServer } from "./server";
import { HttpErrorHandler } from "./common/infrastructure/adapters/input/handlers/http-error.handler";
import { InMemoryUserRepository } from "./core/user/infrastructure/adapters/output/persistence/in-memory/in-memory-user.repository";
import { MongoUserRepository } from "./core/user/infrastructure/adapters/output/persistence/mongo/mongo-user.repository";
import { CreateUserUseCase } from "./core/user/application/uses-cases/create-user.use-case";
import { UpdateUserUseCase } from "./core/user/application/uses-cases/update-user.use-case";
import { DeleteUserUseCase } from "./core/user/application/uses-cases/delete-user.use-case";
import { FinOneUserByIdUseCase } from "./core/user/application/uses-cases/find-one-user-by-id.use-case";
import { FindOneUserByEmailUseCase } from "./core/user/application/uses-cases/find-one-user-by-email.use-case";
import { FindAllUsersUseCase } from "./core/user/application/uses-cases/find-all-users.use-case";
import { SignInUseCase } from "./core/auth/application/use-cases/sign-in.use-case";
import { SignUpUseCase } from "./core/auth/application/use-cases/sign-up.use-case";
import { UserController } from "./core/user/infrastructure/adapters/input/controllers/user.controller";
import { AuthController } from "./core/auth/infrastructure/adapters/input/controllers/auth.controller";
import { UserRoute } from "./core/user/infrastructure/adapters/input/routes/user.route";
import { AuthRoute } from "./core/auth/infrastructure/adapters/input/routes/auth.route";
import { envConfig } from "./common/infrastructure/config/env.config";
import { CreateCustomerUseCase } from "./customer/application/uses-cases/create-customer.use-case";
import { UpdateCustomerUseCase } from "./customer/application/uses-cases/update-customer.use-case";
import { DeleteCustomerUseCase } from "./customer/application/uses-cases/delete-customer.use-case";
import { FindOneCustomerUseCase } from "./customer/application/uses-cases/find-one-customer.use-case";
import { FindAllCustomerUseCase } from "./customer/application/uses-cases/find-all-customer.use-case";
import { InMemoryCustomerRepository } from "./customer/infrastructure/adapters/output/persistence/in-memory/in-memory.customer.repository";
import { CreateEmployeeUseCase } from "./employee/application/uses-cases/create-employee.use-case";
import { UpdateEmployeeUseCase } from "./employee/application/uses-cases/update-employee.use-case";
import { DeleteEmployeeUseCase } from "./employee/application/uses-cases/delete-employee.use-case";
import { FindOneEmployeeUseCase } from "./employee/application/uses-cases/find-one-employee.use-case";
import { FindAllEmployeeUseCase } from "./employee/application/uses-cases/find-all-employee.use-case";
import { InMemoryEmployeeRepository } from "./employee/infrastructure/adapters/output/persistence/in-memory/in-memory.employee.repository";
import { CustomerController } from './customer/infrastructure/adapters/input/controllers/customer.controller';
import { EmployeeController } from "./employee/infrastructure/adapters/input/controllers/employee.controller";
import { CustomerRoute } from "./customer/infrastructure/adapters/input/routes/customer.route";
import { EmployeeRoute } from "./employee/infrastructure/adapters/input/routes/employee.route";
import { InMemorySupplierRepository } from "./supplier/infrastructure/adapters/output/persistence/in-memory/in-memory.customer.repository";
import { CreateSupplierUseCase } from "./supplier/application/uses-cases/create-supplier.use-case";
import { UpdateSupplierUseCase } from "./supplier/application/uses-cases/update-supplier.use-case";
import { DeleteSupplierUseCase } from "./supplier/application/uses-cases/delete-supplier.use-case";
import { FindOneSupplierUseCase } from "./supplier/application/uses-cases/find-one-supplier.use-case";
import { FindAllSupplierUseCase } from "./supplier/application/uses-cases/find-all-supplier.use-case";
import { SupplierController } from "./supplier/infrastructure/adapters/input/controllers/supplier.controller";
import { SupplierRoute } from "./supplier/infrastructure/adapters/input/routes/supplier.route";
import { InMemoryCategoryRepository } from "./category/infrastructure/adapters/output/persistence/in-memory/in-memory.category.repository";
import { CreateCategoryUseCase } from "./category/application/uses-cases/create-category.use-case";
import { UpdateCategoryUseCase } from "./category/application/uses-cases/update-category.use-case";
import { FindAllCategoryUseCase } from "./category/application/uses-cases/find-all-category.use-case";
import { FindOneCategoryByIdUseCase } from "./category/application/uses-cases/find-one-category-by-id.use-case";
import { DeleteCategoryUseCase } from "./category/application/uses-cases/delete-category.use-case";
import { CategoryController } from "./category/infrastructure/adapters/input/controllers/category.controller";
import { CategoryRoute } from "./category/infrastructure/adapters/input/routes/category.route";

const httpErrorHandler = new HttpErrorHandler();

const inMemoryUserRepository = new InMemoryUserRepository()
const mongoUserRepository = new MongoUserRepository()
const inMemoryCustomerRepository = new InMemoryCustomerRepository()
const inMemoryEmployeeRepository = new InMemoryEmployeeRepository()
const inMemorySupplierRepository = new InMemorySupplierRepository()
const inMemoryCategoryRepository = new InMemoryCategoryRepository()



const bcryptPasswordHasherAdapter = new BcryptPasswordHasherAdapter(envConfig.saltRound);
const jwtGenerateAdapter = new JwtGenerateAdapter(envConfig.jwtSecret);

//* Use Case (User)
const createUserUseCase = new CreateUserUseCase(mongoUserRepository, bcryptPasswordHasherAdapter);
const updateUserUseCase = new UpdateUserUseCase(mongoUserRepository);
const deleteUserUseCase = new DeleteUserUseCase(mongoUserRepository);
const findOneUserByIdUseCase = new FinOneUserByIdUseCase(mongoUserRepository);
const findOneUserByEmailUseCase = new FindOneUserByEmailUseCase(mongoUserRepository);
const findAllUsersUseCase = new FindAllUsersUseCase(mongoUserRepository);

//* Use Case (Auth)
const signInUseCase = new SignInUseCase(mongoUserRepository, bcryptPasswordHasherAdapter, jwtGenerateAdapter)
const signUpUseCase = new SignUpUseCase(mongoUserRepository, bcryptPasswordHasherAdapter)


//* Use Case (Customer)
const createCustomerUseCase = new CreateCustomerUseCase(inMemoryCustomerRepository);
const updateCustomerUseCase = new UpdateCustomerUseCase(inMemoryCustomerRepository);
const deleteCustomerUseCase = new DeleteCustomerUseCase(inMemoryCustomerRepository);
const findOneCustomerUseCase = new FindOneCustomerUseCase(inMemoryCustomerRepository);
const findAllCustomersUseCase = new FindAllCustomerUseCase(inMemoryCustomerRepository);


//* Use Case (Employee)
const createEmployeeUseCase = new CreateEmployeeUseCase(inMemoryEmployeeRepository);
const updateEmployeeUseCase = new UpdateEmployeeUseCase(inMemoryEmployeeRepository);
const deleteEmployeeUseCase = new DeleteEmployeeUseCase(inMemoryEmployeeRepository);
const findOneEmployeeUseCase = new FindOneEmployeeUseCase(inMemoryEmployeeRepository);
const findAllEmployeesUseCase = new FindAllEmployeeUseCase(inMemoryEmployeeRepository);


//* Use Case (Supplier)
const createSupplierUseCase = new CreateSupplierUseCase(inMemorySupplierRepository);
const updateSupplierUseCase = new UpdateSupplierUseCase(inMemorySupplierRepository);
const deleteSupplierUseCase = new DeleteSupplierUseCase(inMemorySupplierRepository);
const findOneSupplierUseCase = new FindOneSupplierUseCase(inMemorySupplierRepository);
const findAllSuppliersUseCase = new FindAllSupplierUseCase(inMemorySupplierRepository);



//* Use Case (Category)
const createCategoryUseCase = new CreateCategoryUseCase(inMemoryCategoryRepository);
const updateCategoryUseCase = new UpdateCategoryUseCase(inMemoryCategoryRepository);
const deleteCategoryUseCase = new DeleteCategoryUseCase(inMemoryCategoryRepository);
const findOneCategoryByIdUseCase = new FindOneCategoryByIdUseCase(inMemoryCategoryRepository);
const findAllCategorysUseCase = new FindAllCategoryUseCase(inMemoryCategoryRepository);


//* Controllers (User)
const userController = new UserController(
    createUserUseCase,
    updateUserUseCase,
    deleteUserUseCase,
    findOneUserByIdUseCase,
    findOneUserByEmailUseCase,
    findAllUsersUseCase,
    httpErrorHandler
)
//* Controllers (Auth)
const authController = new AuthController(
    signInUseCase,
    signUpUseCase,
    httpErrorHandler
)


//* Controllers (Customer)
const customerController = new CustomerController(
    createCustomerUseCase,
    updateCustomerUseCase,
    deleteCustomerUseCase,
    findOneCustomerUseCase,
    findAllCustomersUseCase,
)


//* Controllers (Employee)
const employeeController = new EmployeeController(
    createEmployeeUseCase,
    updateEmployeeUseCase,
    deleteEmployeeUseCase,
    findOneEmployeeUseCase,
    findAllEmployeesUseCase,
)



//* Controllers (Supplier)
const supplierController = new SupplierController(
    createSupplierUseCase,
    updateSupplierUseCase,
    deleteSupplierUseCase,
    findOneSupplierUseCase,
    findAllSuppliersUseCase,
)


//* Controllers (Category)
const categoryController = new CategoryController(
    createCategoryUseCase,
    updateCategoryUseCase,
    deleteCategoryUseCase,
    findOneCategoryByIdUseCase,
    findAllCategorysUseCase,
)

//* Routes (User)
const userRoute = new UserRoute(userController);

//* Routes (Auth)
const authRoute = new AuthRoute(authController);


//* Routes (Customer)
const customerRoute = new CustomerRoute(customerController);

//* Routes (Employee)
const employeeRoute = new EmployeeRoute(employeeController);


//* Routes (Supplier)
const supplierRoute = new SupplierRoute(supplierController);


//* Routes (Supplier)
const categoryRoute = new CategoryRoute(categoryController);


const factory = new FactoryRoute(userRoute, authRoute, customerRoute, employeeRoute, supplierRoute, categoryRoute);

export const mongoConfig = new MongoConfig({
    uri: envConfig.mongoUri,
    dbName: envConfig.mongoDbName
});


export const server = new AppServer({ port: envConfig.port, router: factory.router });




