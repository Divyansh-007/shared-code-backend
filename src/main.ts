import { NestFactory } from "@nestjs/core";
import { CustomLogger } from "@app/logger";
import { configureApp } from "./app.config";
import { AppModule } from "./app.module";

// Create logger instance once
const logger = new CustomLogger();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  configureApp(app);
  app.enableShutdownHooks(); // Enable graceful shutdown
  const port = parseInt(process.env.PORT ?? "5001", 10);
  await app.listen(port);
  // Log startup info
  const env = process.env.ENVIRONMENT ?? "development";
  logger.info(`Shared Code API started on port ${port} [ ${env} ]`);
}

bootstrap().catch((err) => {
  logger.error("Failed to start application:", err);
  process.exit(1);
});
