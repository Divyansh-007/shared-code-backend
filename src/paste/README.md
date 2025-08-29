# Paste Module Documentation

## Overview

The Paste module provides a complete CRUD API for managing code snippets and text pastes with features like:

- Public/private visibility
- Password protection
- Expiration dates
- View counting
- Pagination
- Syntax highlighting support

## Folder Structure

```
src/paste/
├── dto/                    # Data Transfer Objects for requests
│   ├── create-paste.dto.ts # Create paste request DTO
│   ├── update-paste.dto.ts # Update paste request DTO
│   └── index.ts           # DTO exports
├── response/              # Response DTOs and interfaces
│   ├── paste-response.dto.ts          # Single paste response
│   ├── paste-list-response.dto.ts     # List item response (truncated)
│   ├── paginated-response.interface.ts # Pagination responses
│   └── index.ts                       # Response exports
├── docs/                  # Documentation and Swagger configurations
│   ├── swagger.constants.ts    # Swagger tags and descriptions
│   ├── api-examples.ts        # API request/response examples
│   ├── error-responses.ts     # Error response schemas
│   └── index.ts              # Documentation exports
├── paste.controller.ts    # API endpoints with Swagger docs
├── paste.service.ts      # Business logic
├── paste.module.ts       # Module configuration
└── README.md             # This file
```

## API Endpoints

### 1. Create Paste

- **POST** `/pastes`
- Creates a new paste with content and metadata
- Associates the paste with the requester's IP address

### 2. Get All Pastes

- **GET** `/pastes`
- Returns paginated list of pastes
- Supports filtering (public only) and pagination
- Query parameters: `page`, `limit`, `publicOnly`

### 3. Get My Pastes

- **GET** `/pastes/my-pastes`
- Returns pastes created from the same IP address
- Supports pagination

### 4. Get Paste by ID

- **GET** `/pastes/:id`
- Retrieves a specific paste by its ID
- Supports password-protected pastes via query parameter
- Increments view count

### 5. Update Paste

- **PATCH** `/pastes/:id`
- Updates an existing paste
- Partial updates supported

### 6. Delete Paste

- **DELETE** `/pastes/:id`
- Permanently removes a paste

### 7. Cleanup Expired

- **POST** `/pastes/cleanup`
- Removes all expired pastes
- Returns count of deleted pastes

## Swagger Documentation

The module includes comprehensive Swagger/OpenAPI documentation with:

- **API Tags**: All endpoints grouped under "Pastes"
- **Detailed Descriptions**: Each endpoint has summary and detailed description
- **Request Examples**: Multiple examples for different use cases
- **Response Schemas**: Complete response type definitions
- **Error Responses**: Documented error cases (404, 403, 400)
- **Query Parameters**: Detailed parameter documentation
- **Request Bodies**: Schema validation and examples

### Accessing Documentation

1. Start the development server: `npm run dev`
2. Navigate to: `http://localhost:5001/docs`
3. Use credentials:
   - Username: `admin@sharedcode` (or SWAGGER_USER env var)
   - Password: `zaq1xsw2` (or SWAGGER_PASS env var)

## Features

### Security

- Password protection for sensitive pastes
- IP-based authorship tracking
- Input validation and sanitization

### Data Management

- Automatic expiration handling
- View count tracking
- Pagination for large datasets
- Content truncation in list views

### Developer Experience

- Complete Swagger documentation
- Organized folder structure
- Comprehensive error handling
- Type-safe DTOs and responses

## Response Types

### PasteResponseDto

Complete paste information including:

- `id`, `title`, `content`, `language`
- `createdAt`, `updatedAt`, `expiresAt`
- `viewCount`, `isPublic`, `authorIp`
- Password field is excluded from responses

### PasteListResponseDto

Truncated paste information for lists:

- Same fields as PasteResponseDto
- Content truncated to 200 characters
- Password and authorIp excluded

### PaginatedPasteResponseDto

Paginated response containing:

- `data`: Array of paste items
- `total`: Total count
- `page`: Current page number
- `totalPages`: Total pages available

## Usage Examples

### Creating a Paste

```json
POST /pastes
{
  "title": "Hello World Example",
  "content": "console.log('Hello, World!');",
  "language": "javascript",
  "expiresAt": "2024-12-31T23:59:59Z",
  "isPublic": true
}
```

### Creating a Password-Protected Paste

```json
POST /pastes
{
  "title": "Secret Code",
  "content": "const secret = 'my-secret-key';",
  "language": "javascript",
  "isPublic": false,
  "password": "mysecretpassword"
}
```

### Getting Paginated Results

```
GET /pastes?page=2&limit=10&publicOnly=true
```

### Accessing Password-Protected Paste

```
GET /pastes/cm123abc456def789?password=mysecretpassword
```

This module provides a robust, well-documented API for paste management with comprehensive Swagger documentation for easy integration and testing.
