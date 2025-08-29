import { Exclude } from "class-transformer";
import { ApiProperty, ApiHideProperty } from "@nestjs/swagger";

export class PasteResponseDto {
  @ApiProperty({
    description: "Unique identifier for the paste",
    example: "cm123abc456def789",
  })
  id: string;

  @ApiProperty({
    description: "Title of the paste (optional)",
    example: "My Code Snippet",
    required: false,
  })
  title?: string;

  @ApiProperty({
    description: "Content of the paste",
    example: 'console.log("Hello World!");',
  })
  content: string;

  @ApiProperty({
    description: "Programming language for syntax highlighting",
    example: "javascript",
    default: "text",
  })
  language: string;

  @ApiProperty({
    description: "When the paste was created",
    example: "2024-01-15T10:30:00Z",
  })
  createdAt: Date;

  @ApiProperty({
    description: "When the paste was last updated",
    example: "2024-01-15T10:30:00Z",
  })
  updatedAt: Date;

  @ApiProperty({
    description: "When the paste expires (null for no expiration)",
    example: "2024-01-22T10:30:00Z",
    required: false,
  })
  expiresAt?: Date;

  @ApiProperty({
    description: "Number of times the paste has been viewed",
    example: 42,
    minimum: 0,
  })
  viewCount: number;

  @ApiProperty({
    description: "Whether the paste is publicly visible",
    example: true,
  })
  isPublic: boolean;

  @ApiProperty({
    description: "IP address of the author (optional)",
    example: "192.168.1.1",
    required: false,
  })
  authorIp?: string;

  @Exclude()
  @ApiHideProperty()
  password?: string;

  constructor(partial: Partial<PasteResponseDto>) {
    Object.assign(this, partial);
  }
}
