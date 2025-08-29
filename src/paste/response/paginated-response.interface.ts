import { ApiProperty } from "@nestjs/swagger";
import { PasteListResponseDto } from "./paste-list-response.dto";

export class PaginatedPasteResponseDto {
  @ApiProperty({
    description: "Array of paste items",
    type: [PasteListResponseDto],
  })
  data: PasteListResponseDto[];

  @ApiProperty({
    description: "Total number of pastes matching the query",
    example: 150,
    minimum: 0,
  })
  total: number;

  @ApiProperty({
    description: "Current page number",
    example: 1,
    minimum: 1,
  })
  page: number;

  @ApiProperty({
    description: "Total number of pages",
    example: 8,
    minimum: 1,
  })
  totalPages: number;
}

export class CleanupResponseDto {
  @ApiProperty({
    description: "Number of expired pastes that were deleted",
    example: 25,
    minimum: 0,
  })
  count: number;
}
