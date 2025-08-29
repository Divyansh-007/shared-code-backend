import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  Req,
  UseInterceptors,
  ClassSerializerInterceptor,
  ValidationPipe,
  UsePipes,
  HttpStatus,
} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiParam,
  ApiBody,
  ApiHeader,
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiForbiddenResponse,
} from "@nestjs/swagger";
import { PasteService } from "./paste.service";
import { CreatePasteDto, UpdatePasteDto } from "./dto";
import {
  PasteResponseDto,
  PaginatedPasteResponseDto,
  CleanupResponseDto,
} from "./response";
import { PASTE_TAGS, PASTE_ENDPOINTS, PASTE_DESCRIPTIONS } from "./docs";
import { ERROR_RESPONSES, PASTE_EXAMPLES } from "./docs";
import { Request } from "express";

@ApiTags(PASTE_TAGS.PASTES)
@Controller("pastes")
@UseInterceptors(ClassSerializerInterceptor)
export class PasteController {
  constructor(private readonly pasteService: PasteService) {}

  @Post()
  @ApiOperation({
    summary: PASTE_ENDPOINTS.CREATE,
    description: PASTE_DESCRIPTIONS.CREATE,
  })
  @ApiBody({
    type: CreatePasteDto,
    examples: {
      simple: {
        summary: "Simple paste",
        value: PASTE_EXAMPLES.CREATE_REQUEST,
      },
      passwordProtected: {
        summary: "Password protected paste",
        value: PASTE_EXAMPLES.PASSWORD_PROTECTED,
      },
    },
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: "Paste created successfully",
    type: PasteResponseDto,
    example: PASTE_EXAMPLES.CREATE_RESPONSE,
  })
  @ApiBadRequestResponse(ERROR_RESPONSES.VALIDATION_ERROR)
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  create(@Body() createPasteDto: CreatePasteDto, @Req() req: Request) {
    const authorIp = req.ip || req.connection.remoteAddress || "unknown";
    return this.pasteService.create(createPasteDto, authorIp);
  }

  @Get()
  @ApiOperation({
    summary: PASTE_ENDPOINTS.GET_ALL,
    description: PASTE_DESCRIPTIONS.GET_ALL,
  })
  @ApiQuery({
    name: "page",
    description: "Page number for pagination",
    required: false,
    example: 1,
    type: Number,
  })
  @ApiQuery({
    name: "limit",
    description: "Number of items per page (max 100)",
    required: false,
    example: 20,
    type: Number,
  })
  @ApiQuery({
    name: "publicOnly",
    description: "Filter to only public pastes",
    required: false,
    example: true,
    type: Boolean,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: "List of pastes with pagination",
    type: PaginatedPasteResponseDto,
    example: PASTE_EXAMPLES.PAGINATED_RESPONSE,
  })
  findAll(
    @Query("page") page: string = "1",
    @Query("limit") limit: string = "20",
    @Query("publicOnly") publicOnly: string = "true"
  ) {
    return this.pasteService.findAll(
      parseInt(page, 10),
      Math.min(parseInt(limit, 10), 100), // Max 100 items per page
      publicOnly === "true"
    );
  }

  @Get("my-pastes")
  @ApiOperation({
    summary: PASTE_ENDPOINTS.GET_MY_PASTES,
    description: PASTE_DESCRIPTIONS.GET_MY_PASTES,
  })
  @ApiQuery({
    name: "page",
    description: "Page number for pagination",
    required: false,
    example: 1,
    type: Number,
  })
  @ApiQuery({
    name: "limit",
    description: "Number of items per page (max 100)",
    required: false,
    example: 20,
    type: Number,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: "List of your pastes with pagination",
    type: PaginatedPasteResponseDto,
    example: PASTE_EXAMPLES.PAGINATED_RESPONSE,
  })
  findMyPastes(
    @Req() req: Request,
    @Query("page") page: string = "1",
    @Query("limit") limit: string = "20"
  ) {
    const authorIp = req.ip || req.connection.remoteAddress || "unknown";
    return this.pasteService.findByAuthorIp(
      authorIp,
      parseInt(page, 10),
      Math.min(parseInt(limit, 10), 100)
    );
  }

  @Get(":id")
  @ApiOperation({
    summary: PASTE_ENDPOINTS.GET_BY_ID,
    description: PASTE_DESCRIPTIONS.GET_BY_ID,
  })
  @ApiParam({
    name: "id",
    description: "Unique identifier of the paste",
    example: "cm123abc456def789",
  })
  @ApiQuery({
    name: "password",
    description: "Password for password-protected pastes",
    required: false,
    example: "mysecretpassword",
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: "Paste found and returned",
    type: PasteResponseDto,
    example: PASTE_EXAMPLES.CREATE_RESPONSE,
  })
  @ApiNotFoundResponse(ERROR_RESPONSES.PASTE_NOT_FOUND)
  @ApiForbiddenResponse(ERROR_RESPONSES.INVALID_PASSWORD)
  findOne(@Param("id") id: string, @Query("password") password?: string) {
    return this.pasteService.findOne(id, password);
  }

  @Patch(":id")
  @ApiOperation({
    summary: PASTE_ENDPOINTS.UPDATE,
    description: PASTE_DESCRIPTIONS.UPDATE,
  })
  @ApiParam({
    name: "id",
    description: "Unique identifier of the paste",
    example: "cm123abc456def789",
  })
  @ApiBody({
    type: UpdatePasteDto,
    examples: {
      update: {
        summary: "Update paste",
        value: PASTE_EXAMPLES.UPDATE_REQUEST,
      },
    },
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: "Paste updated successfully",
    type: PasteResponseDto,
  })
  @ApiNotFoundResponse(ERROR_RESPONSES.PASTE_NOT_FOUND)
  @ApiBadRequestResponse(ERROR_RESPONSES.VALIDATION_ERROR)
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  update(@Param("id") id: string, @Body() updatePasteDto: UpdatePasteDto) {
    return this.pasteService.update(id, updatePasteDto);
  }

  @Delete(":id")
  @ApiOperation({
    summary: PASTE_ENDPOINTS.DELETE,
    description: PASTE_DESCRIPTIONS.DELETE,
  })
  @ApiParam({
    name: "id",
    description: "Unique identifier of the paste",
    example: "cm123abc456def789",
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: "Paste deleted successfully",
  })
  @ApiNotFoundResponse(ERROR_RESPONSES.PASTE_NOT_FOUND)
  remove(@Param("id") id: string) {
    return this.pasteService.remove(id);
  }

  @Post("cleanup")
  @ApiOperation({
    summary: PASTE_ENDPOINTS.CLEANUP,
    description: PASTE_DESCRIPTIONS.CLEANUP,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: "Expired pastes cleaned up successfully",
    type: CleanupResponseDto,
    example: { count: 25 },
  })
  cleanupExpired() {
    return this.pasteService.cleanupExpiredPastes();
  }
}
