# Shared Code Backend

A robust shared code service built with NestJS, Prisma, and MongoDB. This backend API provides a complete paste/code sharing platform with advanced features for managing code snippets.

## Features

- Create, read, update, and delete pastes
- Password protection for pastes
- Expiration dates for pastes
- Public/private visibility settings
- View counter tracking
- Pagination support
- Author IP tracking
- Automatic cleanup of expired pastes
- Swagger API documentation
- Custom logger module
- TypeScript support with strict typing
- Comprehensive testing setup

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- MongoDB database (local or MongoDB Atlas)
- Yarn package manager

### Setup Instructions

1. **Clone and install dependencies**

   ```bash
   yarn install
   ```

2. **Configure environment**

   ```bash
   cp env-example .env
   ```

   Edit `.env` and set your MongoDB connection string:

   ```
   DATABASE_URL="mongodb://localhost:27017/sharedcode"
   ```

3. **Setup database**

   ```bash
   yarn migrate
   ```

4. **Start development server**

   ```bash
   yarn dev
   ```

5. **Test the API**
   - The server will start on http://localhost:3000
   - API documentation is available at http://localhost:3000/docs (Swagger UI)

   Create a paste:

   ```bash
   curl -X POST http://localhost:3000/pastes \
     -H "Content-Type: application/json" \
     -d '{
       "title": "Hello World",
       "content": "console.log(\"Hello, World!\");",
       "language": "javascript"
     }'
   ```

## Available Scripts

### Development

- `yarn dev` - Start in development mode with hot reload
- `yarn start` - Start the application
- `yarn build` - Build the application for production
- `yarn start:prod` - Start in production mode

### Database

- `yarn migrate` - Run database migrations and generate Prisma client
- `yarn generate` - Generate Prisma client
- `yarn db:dev:console` - Open Prisma Studio for database management
- `yarn db:dev:migrate` - Push database schema and generate client
- `yarn db:test:console` - Open Prisma Studio for test database
- `yarn db:test:migrate` - Push test database schema and generate client

### Code Quality

- `yarn lint:check` - Check for linting errors
- `yarn lint:fix` - Fix linting errors automatically
- `yarn format:check` - Check code formatting
- `yarn format:fix` - Fix code formatting
- `yarn format` - Format all TypeScript files
- `yarn type-check` - Run TypeScript type checking

### Testing

- `yarn test` - Run unit tests
- `yarn test:watch` - Run tests in watch mode
- `yarn test:cov` - Run tests with coverage report
- `yarn test:e2e` - Run end-to-end tests
- `yarn test:debug` - Run tests in debug mode

## Project Structure

```
src/
├── paste/                    # Paste module
│   ├── dto/                 # Data Transfer Objects
│   │   ├── create-paste.dto.ts
│   │   ├── update-paste.dto.ts
│   │   └── index.ts
│   ├── response/            # Response DTOs
│   │   ├── paste-response.dto.ts
│   │   ├── paste-list-response.dto.ts
│   │   ├── paginated-response.interface.ts
│   │   └── index.ts
│   ├── docs/                # API documentation
│   │   ├── swagger.constants.ts
│   │   ├── api-examples.ts
│   │   ├── error-responses.ts
│   │   └── index.ts
│   ├── paste.controller.ts  # REST API endpoints
│   ├── paste.service.ts     # Business logic
│   ├── paste.module.ts      # Module definition
│   └── README.md           # Paste module documentation
├── prisma/                  # Database module
│   ├── prisma.service.ts   # Prisma client service
│   └── prisma.module.ts    # Prisma module
├── app.config.ts           # Application configuration
├── app.module.ts           # Main application module
└── main.ts                 # Application entry point

libs/
└── logger/                  # Custom logger library
    └── src/
        ├── logger.service.ts
        ├── logger.module.ts
        ├── logger.middleware.ts
        └── index.ts

prisma/
└── schema.prisma           # Database schema definition

dist/                       # Compiled JavaScript output
test/                       # E2E tests
```

## MongoDB Connection Examples

**Local MongoDB:**

```
DATABASE_URL="mongodb://localhost:27017/sharedcode"
```

**MongoDB with authentication:**

```
DATABASE_URL="mongodb://username:password@localhost:27017/sharedcode?authSource=admin"
```

**MongoDB Atlas:**

```
DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/sharedcode?retryWrites=true&w=majority"
```

## Environment Variables

Create a `.env` file based on `env-example` with the following variables:

- `DATABASE_URL`: MongoDB connection string (required)
- `PORT`: Server port (optional, defaults to 3000)
- `ENVIRONMENT`: Environment mode (development/production)
- `ENABLE_LOGGER`: For enabling logger libs to log all events on terminal

## API Documentation

### Swagger UI

Once the server is running, you can access the interactive API documentation at:

- **Local**: http://localhost:3000/docs
- **Development**: Your development URL + `/docs`

The Swagger documentation includes:

- All available endpoints
- Request/response schemas
- Example requests and responses
- Authentication requirements
- Error response formats

## API Testing

You can test the API using:

- **Swagger UI** - Built-in interactive documentation at `/docs`
- **Postman** - Import endpoints from Swagger documentation
- **cURL** - Command line testing (examples provided above)
- **Thunder Client** - VS Code extension
- **Insomnia** - API client

## Development

### Code Style

This project uses:

- **ESLint** for linting
- **Prettier** for code formatting
- **TypeScript** for type safety

Run `yarn lint:fix` and `yarn format:fix` before committing.

### Pre-commit Hooks

The project is configured to run linting and formatting checks before commits.

## Deployment

### Production Build

```bash
yarn build
yarn start:prod
```

### Environment Setup

1. Set `ENVIRONMENT=production`
2. Configure production MongoDB connection
3. Ensure all required environment variables are set

### Docker (Optional)

The application can be containerized using Docker. A Dockerfile is recommended for production deployments.

## Troubleshooting

### Common Issues

**Database Connection Failed**

- Verify MongoDB is running
- Check `DATABASE_URL` in your `.env` file
- Ensure database user has proper permissions

**Port Already in Use**

- Change the port in your `.env` file
- Kill the process using the port: `lsof -ti:3000 | xargs kill`

**Prisma Issues**

- Run `yarn generate` to regenerate Prisma client
- Run `yarn migrate` to sync database schema

**TypeScript Errors**

- Run `yarn type-check` to see detailed type errors
- Ensure all dependencies are installed: `yarn install`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under UNLICENSED.
