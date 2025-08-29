import { Module } from "@nestjs/common";
import { PasteService } from "./paste.service";
import { PasteController } from "./paste.controller";
import { PrismaModule } from "../prisma/prisma.module";

@Module({
  imports: [PrismaModule],
  controllers: [PasteController],
  providers: [PasteService],
  exports: [PasteService],
})
export class PasteModule {}
