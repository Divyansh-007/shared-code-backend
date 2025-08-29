import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreatePasteDto, UpdatePasteDto } from "./dto";
import { PasteResponseDto, PasteListResponseDto } from "./response";
import { plainToClass } from "class-transformer";

@Injectable()
export class PasteService {
  constructor(private prisma: PrismaService) {}

  async create(
    createPasteDto: CreatePasteDto,
    authorIp?: string
  ): Promise<PasteResponseDto> {
    const paste = await this.prisma.paste.create({
      data: {
        ...createPasteDto,
        expiresAt: createPasteDto.expiresAt
          ? new Date(createPasteDto.expiresAt)
          : null,
        authorIp,
      },
    });

    return plainToClass(PasteResponseDto, paste, {
      excludeExtraneousValues: false,
    });
  }

  async findAll(
    page: number = 1,
    limit: number = 20,
    publicOnly: boolean = true
  ): Promise<{
    data: PasteListResponseDto[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    const skip = (page - 1) * limit;

    const where = publicOnly
      ? {
          isPublic: true,
          OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }],
        }
      : {
          OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }],
        };

    const [pastes, total] = await Promise.all([
      this.prisma.paste.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      this.prisma.paste.count({ where }),
    ]);

    const data = pastes.map((paste) =>
      plainToClass(PasteListResponseDto, paste, {
        excludeExtraneousValues: false,
      })
    );

    return {
      data,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string, password?: string): Promise<PasteResponseDto> {
    const paste = await this.prisma.paste.findUnique({
      where: { id },
    });

    if (!paste) {
      throw new NotFoundException("Paste not found");
    }

    // Check if paste has expired
    if (paste.expiresAt && paste.expiresAt < new Date()) {
      throw new NotFoundException("Paste has expired");
    }

    // Check password if paste is password protected
    if (paste.password && paste.password !== password) {
      throw new ForbiddenException("Invalid password");
    }

    // Increment view count
    await this.prisma.paste.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });

    return plainToClass(
      PasteResponseDto,
      { ...paste, viewCount: paste.viewCount + 1 },
      {
        excludeExtraneousValues: false,
      }
    );
  }

  async update(
    id: string,
    updatePasteDto: UpdatePasteDto
  ): Promise<PasteResponseDto> {
    const existingPaste = await this.prisma.paste.findUnique({
      where: { id },
    });

    if (!existingPaste) {
      throw new NotFoundException("Paste not found");
    }

    const paste = await this.prisma.paste.update({
      where: { id },
      data: {
        ...updatePasteDto,
        expiresAt: updatePasteDto.expiresAt
          ? new Date(updatePasteDto.expiresAt)
          : undefined,
      },
    });

    return plainToClass(PasteResponseDto, paste, {
      excludeExtraneousValues: false,
    });
  }

  async remove(id: string): Promise<void> {
    const paste = await this.prisma.paste.findUnique({
      where: { id },
    });

    if (!paste) {
      throw new NotFoundException("Paste not found");
    }

    await this.prisma.paste.delete({
      where: { id },
    });
  }

  async findByAuthorIp(
    authorIp: string,
    page: number = 1,
    limit: number = 20
  ): Promise<{
    data: PasteListResponseDto[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    const skip = (page - 1) * limit;

    const where = {
      authorIp,
      OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }],
    };

    const [pastes, total] = await Promise.all([
      this.prisma.paste.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      this.prisma.paste.count({ where }),
    ]);

    const data = pastes.map((paste) =>
      plainToClass(PasteListResponseDto, paste, {
        excludeExtraneousValues: false,
      })
    );

    return {
      data,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  async cleanupExpiredPastes(): Promise<{ count: number }> {
    const result = await this.prisma.paste.deleteMany({
      where: {
        expiresAt: {
          lt: new Date(),
        },
      },
    });

    return { count: result.count };
  }
}
