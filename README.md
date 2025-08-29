# Shared Code API

A simple shared code service built with NestJS, Prisma, and MongoDB.

## Features

- Create, read, update, and delete pastes
- Password protection for pastes
- Expiration dates for pastes
- Public/private visibility settings
- View counter
- Pagination support
- Author IP tracking
- Automatic cleanup of expired pastes

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- MongoDB database (local or MongoDB Atlas)
- Yarn package manager

### Setup Instructions

1. **Install dependencies**

   ```bash
   yarn setup
   ```

2. **Configure environment**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and set your MongoDB connection string:

   ```
   DATABASE_URL="mongodb://localhost:27017/sharedcode"
   ```

3. **Start development server**

   ```bash
   yarn start:dev
   ```

4. **Test the API**
   The server will start on http://localhost:3000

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

- `yarn start:dev` - Start in development mode with hot reload
- `yarn build` - Build the application
- `yarn start:prod` - Start in production mode
- `yarn lint` - Run linter
- `yarn test` - Run tests
- `yarn prisma:studio` - Open Prisma Studio for database management

## Project Structure

```
src/
├── paste/                 # Paste module
│   ├── dto/              # Data Transfer Objects
│   ├── paste.controller.ts
│   ├── paste.service.ts
│   └── paste.module.ts
├── prisma/               # Database module
└── app.module.ts         # Main application module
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

- `DATABASE_URL`: MongoDB connection string

## API Testing

You can use tools like:

- **Postman** - Import the endpoints from this documentation
- **cURL** - Command line testing
- **Thunder Client** - VS Code extension
- **Insomnia** - API client
