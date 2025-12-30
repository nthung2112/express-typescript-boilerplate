# 🚀 Express TypeScript Boilerplate

## 🌟 Introduction

Welcome to Express TypeScript Boilerplate 2025 – a simple and ready-to-use starting point for building backend web services with Express.js and TypeScript.

## 💡 Why We Made This

This starter kit helps you:

- ✨ Start new projects faster
- 📊 Write clean, consistent code
- ⚡ Build things quickly
- 🛡️ Follow best practices for security and testing

## 🚀 What's Included

- 📁 Well-organized folders: Files grouped by feature so you can find things easily
- 💨 Fast development: Quick code running with `tsx` and error checking with `tsc`
- 🔧 Safe settings: Environment settings checked with Zod to prevent errors
- 🔗 Short import paths: Clean code with easy imports using path shortcuts
- 🔄 Auto-updates: Keeps dependencies up-to-date with Renovate
- 🔒 Better security: Built-in protection with Helmet and CORS settings
- 📊 Easy tracking: Built-in logging with `pino-http`
- 🧪 Ready-to-test: Testing tools with Vitest and Supertest already set up
- ✅ Clean code: Consistent coding style with `Biomejs`
- 📃 Standard responses: Unified API responses using `ServiceResponse`
- 🐳 Easy deployment: Ready for Docker containers
- 📝 Input checking: Request validation using Zod
- 🧩 API browser: Interactive API docs with Swagger UI

## 🛠️ Getting Started

### Step-by-Step Guide

#### Step 1: 🚀 Initial Setup

- Clone the repository: `git clone https://github.com/nthung2112/express-typescript.git`
- Navigate: `cd express-typescript`
- Install dependencies: `pnpm install`

#### Step 2: ⚙️ Environment Configuration

- Create `.env`: Copy `.env.template` to `.env`
- Update `.env`: Fill in necessary environment variables

#### Step 3: 🏃‍♂️ Running the Project

- Development Mode: `pnpm start:dev`
- Building: `pnpm build`
- Production Mode: Set `NODE_ENV="production"` in `.env` then `pnpm build && pnpm start:prod`

## 🤝 Feedback and Contributions

We'd love to hear your feedback and suggestions for further improvements. Feel free to contribute and join us in making backend development cleaner and faster!

🎉 Happy coding!

## 📁 Folder Structure

```code
├── Dockerfile
├── package.json
├── README.md
├── src
│   ├── __tests__                    # Test files organized by feature
│   │   ├── docs
│   │   │   └── openAPIRouter.test.ts
│   │   ├── middlewares
│   │   │   ├── errorHandler.test.ts
│   │   │   └── requestLogger.test.ts
│   │   ├── routes
│   │   │   ├── healthCheck.routes.test.ts
│   │   │   └── user.routes.test.ts
│   │   └── services
│   │       └── user.service.test.ts
│   ├── config                       # Configuration (environment variables)
│   │   ├── env.ts
│   │   └── index.ts
│   ├── controllers                  # Route handlers/controllers
│   │   ├── healthCheck.controller.ts
│   │   ├── index.ts
│   │   └── user.controller.ts
│   ├── docs                         # OpenAPI/Swagger documentation
│   │   ├── index.ts
│   │   ├── openAPIDocumentGenerator.ts
│   │   ├── openAPIResponseBuilders.ts
│   │   └── openAPIRouter.ts
│   ├── middlewares                  # Express middlewares
│   │   ├── errorHandler.ts
│   │   ├── index.ts
│   │   ├── rateLimiter.ts
│   │   ├── requestLogger.ts
│   │   └── validateRequest.ts
│   ├── models                       # Data models and schemas
│   │   ├── index.ts
│   │   ├── serviceResponse.ts
│   │   └── user.model.ts
│   ├── repositories                 # Data access layer
│   │   ├── index.ts
│   │   └── user.repository.ts
│   ├── routes                       # Route definitions
│   │   ├── healthCheck.routes.ts
│   │   ├── index.ts
│   │   └── user.routes.ts
│   ├── services                     # Business logic layer
│   │   ├── index.ts
│   │   └── user.service.ts
│   ├── utils                        # Utility functions
│   │   ├── commonValidation.ts
│   │   └── index.ts
│   ├── app.ts                       # Express app setup
│   └── index.ts                     # Entry point
├── tsconfig.json
└── vite.config.mts
```

## 🏗️ Architecture

The project follows a clean, layered architecture with clear separation of concerns:

| Layer            | Description                                               |
| ---------------- | --------------------------------------------------------- |
| **Routes**       | Define API endpoints and connect them to controllers      |
| **Controllers**  | Handle HTTP requests/responses, delegate to services      |
| **Services**     | Contain business logic, coordinate between repositories   |
| **Repositories** | Data access layer, interact with databases/storage        |
| **Models**       | Define data structures and validation schemas             |
| **Middlewares**  | Handle cross-cutting concerns (auth, logging, validation) |
| **Config**       | Environment configuration and settings                    |
| **Utils**        | Shared utility functions                                  |
| **Docs**         | OpenAPI/Swagger API documentation                         |
