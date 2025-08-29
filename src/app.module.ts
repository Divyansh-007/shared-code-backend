import { Module } from "@nestjs/common";
import { PrismaModule } from "./prisma/prisma.module";
import { PasteModule } from "./paste/paste.module";
import { ConfigModule } from "@nestjs/config";

import { LoggerModule } from "@app/logger";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    LoggerModule.forRoot(process.env.ENABLE_LOGGER === "true"),
    PrismaModule,
    PasteModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
