import { ApiProperty } from "@nestjs/swagger";

export class ErrorResponseDto {
  @ApiProperty({ example: 400 })
  statusCode: number;

  @ApiProperty({ example: "Validation failed" })
  message: string | string[];

  @ApiProperty({ example: "Bad Request" })
  error: string;
}

export class NotFoundErrorDto {
  @ApiProperty({ example: 404 })
  statusCode: number;

  @ApiProperty({ example: "Paste not found" })
  message: string;

  @ApiProperty({ example: "Not Found" })
  error: string;
}

export class ForbiddenErrorDto {
  @ApiProperty({ example: 403 })
  statusCode: number;

  @ApiProperty({ example: "Invalid password" })
  message: string;

  @ApiProperty({ example: "Forbidden" })
  error: string;
}

export const ERROR_RESPONSES = {
  PASTE_NOT_FOUND: {
    description: "Paste not found",
    type: NotFoundErrorDto,
    example: {
      statusCode: 404,
      message: "Paste not found",
      error: "Not Found",
    },
  },

  PASTE_EXPIRED: {
    description: "Paste has expired",
    type: NotFoundErrorDto,
    example: {
      statusCode: 404,
      message: "Paste has expired",
      error: "Not Found",
    },
  },

  INVALID_PASSWORD: {
    description: "Invalid password for password-protected paste",
    type: ForbiddenErrorDto,
    example: {
      statusCode: 403,
      message: "Invalid password",
      error: "Forbidden",
    },
  },

  VALIDATION_ERROR: {
    description: "Validation failed",
    type: ErrorResponseDto,
    example: {
      statusCode: 400,
      message: ["Content cannot be empty"],
      error: "Bad Request",
    },
  },
} as const;
