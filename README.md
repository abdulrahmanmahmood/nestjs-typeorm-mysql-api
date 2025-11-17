# 🚀 NestJS Payment API with TypeORM & MySQL

<p align="center">
  <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="NestJS Logo" />
</p>

<p align="center">
  Enterprise-grade REST API built with modern technologies and best practices
</p>

<p align="center">
  <img src="https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
  <img src="https://img.shields.io/badge/Jest-323330?style=for-the-badge&logo=Jest&logoColor=white" alt="Jest" />
  <img src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint" />
</p>

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Code Quality](#code-quality)
- [Project Structure](#project-structure)
- [Development Patterns](#development-patterns)
- [Contributing](#contributing)

## 🎯 Overview

This project demonstrates professional backend development using **NestJS** framework with **TypeORM** and **MySQL**. It showcases modern software architecture patterns, clean code principles, and industry best practices for building scalable, maintainable enterprise applications.

### Key Highlights

- ✅ **Clean Architecture** - Separation of concerns with modular design
- ✅ **SOLID Principles** - Dependency injection and interface segregation
- ✅ **Type Safety** - Full TypeScript implementation
- ✅ **Database ORM** - TypeORM with MySQL integration
- ✅ **Comprehensive Testing** - Unit and E2E test coverage
- ✅ **Code Quality** - ESLint, Prettier, and strict TypeScript configs
- ✅ **Health Monitoring** - Built-in health check endpoints
- ✅ **Production Ready** - Error handling, validation, and logging

## ✨ Features

### 💳 Payment Management
- Create, read, update, and delete payment records
- Data validation and sanitization
- Business logic separation
- Error handling and logging

### 🏥 Health Monitoring
- Application health status endpoints
- Database connectivity checks
- Service availability monitoring
- Production readiness indicators

### 🛡️ Code Quality & Security
- Input validation with DTOs
- TypeScript strict mode
- Comprehensive error handling
- Automated code formatting and linting

## 🛠️ Tech Stack

### Core Framework
- **NestJS** - Progressive Node.js framework
- **TypeScript** - Type-safe JavaScript superset
- **Node.js** - JavaScript runtime environment

### Database & ORM
- **MySQL** - Relational database management system
- **TypeORM** - Object-Relational Mapping library
- **mysql2** - MySQL client for Node.js

### Development Tools
- **Jest** - Testing framework with coverage reports
- **ESLint** - JavaScript/TypeScript linting utility
- **Prettier** - Code formatter for consistent style
- **ts-node** - TypeScript execution environment

### Package Management
- **pnpm** - Fast, disk space efficient package manager

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Controllers   │    │    Services     │    │   Entities      │
│   (HTTP Layer)  │───▶│ (Business Logic)│───▶│  (Data Models)  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│      DTOs       │    │   Repositories  │    │    Database     │
│  (Validation)   │    │ (Data Access)   │    │     (MySQL)     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Design Patterns Used

- **Dependency Injection** - Loose coupling and testability
- **Repository Pattern** - Data access abstraction
- **DTO Pattern** - Data validation and transfer
- **Module Pattern** - Feature-based organization
- **Decorator Pattern** - Metadata and validation
- **Factory Pattern** - Object creation abstraction

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MySQL (v8.0 or higher)
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/nestjs-typeorm-mysql-api.git
cd nestjs-typeorm-mysql-api
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Environment Configuration**
```bash
# Create .env file
cp .env.example .env

# Configure your database connection
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=your_username
DB_PASSWORD=your_password
DB_DATABASE=nest_api
```

4. **Database Setup**
```bash
# Create database
mysql -u root -p -e "CREATE DATABASE nest_api;"

# Run migrations (if available)
pnpm run migration:run
```

5. **Start the application**
```bash
# Development mode with hot reload
pnpm run start:dev

# Production mode
pnpm run start:prod
```

The API will be available at `http://localhost:3000`

## 📚 API Documentation

### Payment Endpoints

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| `GET` | `/payment` | Get all payments | - |
| `GET` | `/payment/:id` | Get payment by ID | - |
| `POST` | `/payment` | Create new payment | `CreatePaymentDto` |
| `PUT` | `/payment/:id` | Update payment | `UpdatePaymentDto` |
| `DELETE` | `/payment/:id` | Delete payment | - |

### Health Check Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Application health status |
| `GET` | `/health/database` | Database connectivity |

### Example Request/Response

**Create Payment**
```bash
POST /payment
Content-Type: application/json

{
  "amount": 100.50,
  "currency": "USD",
  "description": "Product purchase"
}
```

**Response**
```json
{
  "id": 1,
  "amount": 100.50,
  "currency": "USD",
  "description": "Product purchase",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

## 🧪 Testing

### Running Tests

```bash
# Unit tests
pnpm run test

# Watch mode for development
pnpm run test:watch

# End-to-end tests
pnpm run test:e2e

# Test coverage report
pnpm run test:cov
```

### Test Structure

```
test/
├── unit/                 # Unit tests
│   ├── payment.service.spec.ts
│   ├── payment.controller.spec.ts
│   └── health.controller.spec.ts
├── e2e/                  # End-to-end tests
│   └── payment.e2e-spec.ts
└── fixtures/             # Test data and mocks
```

### Testing Best Practices

- **Isolated Tests** - Each test is independent
- **Mocked Dependencies** - External services are mocked
- **Comprehensive Coverage** - Business logic and edge cases
- **Readable Assertions** - Clear test descriptions and expectations

## 🎨 Code Quality

### Linting & Formatting

```bash
# Run ESLint
pnpm run lint

# Fix ESLint issues
pnpm run lint:fix

# Format code with Prettier
pnpm run format
```

### Code Standards

- **TypeScript Strict Mode** - Enhanced type checking
- **ESLint Configuration** - Consistent code style
- **Prettier Integration** - Automated code formatting
- **Husky Git Hooks** - Pre-commit quality checks
- **Import Sorting** - Organized import statements

## 📁 Project Structure

```
src/
├── main.ts                    # Application entry point
├── app.module.ts             # Root application module
├── app.controller.ts         # Main application controller
├── app.service.ts           # Main application service
├── payment/                 # Payment feature module
│   ├── payment.module.ts    # Payment module
│   ├── payment.controller.ts # Payment HTTP endpoints
│   ├── payment.service.ts   # Payment business logic
│   ├── dto/                 # Data Transfer Objects
│   │   ├── create-payment.dto.ts
│   │   └── update-payment.dto.ts
│   └── entities/            # Database entities
│       └── payment.entity.ts
└── health/                  # Health check module
    ├── health.module.ts
    └── health.controller.ts
```

## 🏛️ Development Patterns

### Dependency Injection
```typescript
@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Payment)
    private paymentRepository: Repository<Payment>
  ) {}
}
```

### DTO Validation
```typescript
export class CreatePaymentDto {
  @IsNumber()
  @IsPositive()
  amount: number;

  @IsString()
  @Length(3, 3)
  currency: string;
}
```

### Error Handling
```typescript
@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    // Custom error handling logic
  }
}
```

### Database Entity
```typescript
@Entity()
export class Payment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('decimal', { precision: 10, scale: 2 })
  amount: number;

  @CreateDateColumn()
  createdAt: Date;
}
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript and ESLint rules
- Write tests for new features
- Update documentation for API changes
- Use conventional commit messages
- Ensure all tests pass before submitting

## 📊 Performance & Monitoring

- **Health Checks** - Built-in monitoring endpoints
- **Error Tracking** - Comprehensive error handling
- **Database Optimization** - Efficient queries and indexing
- **Memory Management** - Proper resource cleanup
- **Logging** - Structured logging for debugging

## 👨‍💻 About the Developer

<p align="center">
  <img src="https://img.shields.io/badge/Developer-Abdulrahman%20Mahmoud-blue?style=for-the-badge&logo=github" alt="Developer" />
</p>

**Abdulrahman Mahmoud** - Full Stack Developer & Software Engineer

- 🌟 Passionate about building scalable and efficient backend systems
- 💼 Experienced in modern web technologies and cloud architecture
- 🎯 Focused on clean code, best practices, and software craftsmanship
- 📫 Connect with me: [LinkedIn](https://linkedin.com/in/abdulrahmanmahmood) | [GitHub](https://github.com/abdulrahmanmahmood)


## 🛡️ Security & Best Practices

- **Input Validation** - All inputs are validated using class-validator
- **Error Handling** - Comprehensive error handling with proper HTTP status codes
- **TypeScript Strict Mode** - Enhanced type safety and error prevention
- **Database Transactions** - ACID compliance for data integrity
- **Environment Variables** - Secure configuration management
- **Logging** - Structured logging for monitoring and debugging

## 🎯 Learning Objectives Demonstrated

This project showcases proficiency in:

### Backend Development
- **RESTful API Design** - Proper HTTP methods, status codes, and resource naming
- **Database Design** - Normalized schema with proper relationships
- **ORM Integration** - TypeORM with migrations and repositories
- **Dependency Injection** - Inversion of Control for better testing

### Software Engineering
- **Clean Architecture** - Layered architecture with separation of concerns
- **SOLID Principles** - Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion
- **Design Patterns** - Repository, Factory, Decorator, and Observer patterns
- **Test Driven Development** - Unit tests, integration tests, and E2E tests

### DevOps & Quality
- **Code Quality Tools** - ESLint, Prettier, and TypeScript strict mode
- **Testing Strategy** - Comprehensive test coverage with Jest
- **Documentation** - Clear API documentation and code comments
- **Version Control** - Git best practices with meaningful commits

## 🌟 Key Technical Achievements

- 🎯 **Type Safety**: 100% TypeScript implementation with strict mode
- 🔧 **Modular Architecture**: Feature-based modules for scalability
- 🧪 **Test Coverage**: Comprehensive unit and E2E test suite
- 📊 **Code Quality**: ESLint + Prettier for consistent code style
- 🏥 **Health Monitoring**: Built-in health checks and monitoring
- 🛡️ **Error Handling**: Robust error handling and validation
- 📝 **Documentation**: Comprehensive API and code documentation
- 🚀 **Performance**: Optimized database queries and efficient algorithms

## 🔮 Future Enhancements

- [ ] **Authentication & Authorization** - JWT-based auth system
- [ ] **API Rate Limiting** - Throttling and request limiting
- [ ] **Caching Layer** - Redis integration for better performance
- [ ] **Microservices** - Split into microservices architecture
- [ ] **Message Queues** - Implement async processing with Bull/Redis
- [ ] **API Versioning** - Support for multiple API versions
- [ ] **Swagger Documentation** - Interactive API documentation
- [ ] **Docker Containerization** - Container-based deployment
- [ ] **CI/CD Pipeline** - Automated testing and deployment
- [ ] **Monitoring & Analytics** - Application performance monitoring

## 🙏 Acknowledgments

- **NestJS Team** - For creating an amazing and powerful framework
- **TypeORM Team** - For providing excellent ORM capabilities
- **Open Source Community** - For continuous inspiration and collaboration
- **MySQL Team** - For reliable database management system

## 📞 Support & Contact

If you have any questions, suggestions, or want to collaborate:


- 💼 **LinkedIn**: [Abdulrahman Mahmoud](https://linkedin.com/in/abdulrahmanmahmood)
- 🐙 **GitHub**: [@abdulrahmanmahmood](https://github.com/abdulrahmanmahmood)


---

<div align="center">

### 💎 **Crafted with Excellence by Abdulrahman Mahmoud** 💎

<img src="https://img.shields.io/badge/Made%20with-❤️-red?style=for-the-badge" alt="Made with Love" />
<img src="https://img.shields.io/badge/Built%20by-Abdulrahman%20Mahmoud-blue?style=for-the-badge&logo=github" alt="Built by Abdulrahman Mahmoud" />

**"Code is like humor. When you have to explain it, it's bad."** - *Cory House*

*Passionate about creating robust, scalable, and maintainable software solutions*

</div>

<p align="center">
  <a href="#top">⬆️ Back to Top</a>
</p>
