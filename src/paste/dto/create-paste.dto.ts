import {
  IsString,
  IsOptional,
  IsBoolean,
  IsDateString,
  MinLength,
} from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreatePasteDto {
  @ApiProperty({
    description: "Title of the paste (optional)",
    example: "My Code Snippet",
    required: false,
  })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiProperty({
    description: "Content of the paste",
    example: 'console.log("Hello World!");',
    minLength: 1,
  })
  @IsString()
  @MinLength(1, { message: "Content cannot be empty" })
  content: string;

  @ApiProperty({
    description: "Programming language for syntax highlighting",
    example: "javascript",
    default: "text",
    required: false,
  })
  @IsOptional()
  @IsString()
  language?: string = "text";

  @ApiProperty({
    description: "When the paste should expire (ISO 8601 date string)",
    example: "2024-12-31T23:59:59Z",
    required: false,
  })
  @IsOptional()
  @IsDateString()
  expiresAt?: string;

  @ApiProperty({
    description: "Whether the paste should be publicly visible",
    example: true,
    default: true,
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  isPublic?: boolean = true;

  @ApiProperty({
    description: "Password to protect the paste (optional)",
    example: "mysecretpassword",
    required: false,
  })
  @IsOptional()
  @IsString()
  password?: string;
}
