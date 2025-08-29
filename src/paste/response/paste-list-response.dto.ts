import { Exclude, Transform } from "class-transformer";
import { ApiProperty, ApiHideProperty } from "@nestjs/swagger";

export class PasteListResponseDto {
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

  @Transform(({ value }) =>
    value.length > 200 ? value.substring(0, 200) + "..." : value
  )
  @ApiProperty({
    description: "Content preview (truncated to 200 characters)",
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

  @Exclude()
  @ApiHideProperty()
  password?: string;

  @Exclude()
  @ApiHideProperty()
  authorIp?: string;

  constructor(partial: Partial<PasteListResponseDto>) {
    Object.assign(this, partial);
  }
}
