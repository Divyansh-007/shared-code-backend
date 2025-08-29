import { CustomLogger, LoggerMiddleware } from "@app/logger";
import { INestApplication, VersioningType } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import * as expressBasicAuth from "express-basic-auth";
import { version } from "../package.json";

/**
 * Configures the NestJS application with CORS, logging, and Swagger documentation.
 *
 * - CORS origins and credentials are set from environment variables.
 * - Swagger docs are protected with basic auth (credentials from env vars).
 * - Swagger is only enabled outside production.
 *
 * @param app The NestJS application instance
 */
export function configureApp(app: INestApplication) {
  // Configure CORS
  app.enableCors({
    origin: process.env.CORS_ORIGIN ?? "*",
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS",
    credentials: true,
  });

  const logger = app.get(CustomLogger);
  app.use(LoggerMiddleware.create(logger));

  // Protect Swagger docs with basic auth (credentials from env)
  const swaggerUser = process.env.SWAGGER_USER ?? "admin@sharedcode";
  const swaggerPass = process.env.SWAGGER_PASS ?? "zaq1xsw2";

  if (!swaggerUser || !swaggerPass) {
    // Optionally log a warning if using default credentials
    logger.warn(
      "Using default Swagger docs credentials. Set SWAGGER_USER and SWAGGER_PASS in env."
    );
  }
  app.use(
    ["/docs", "/docs-json"],
    expressBasicAuth({
      challenge: true,
      users: { [swaggerUser]: swaggerPass },
    })
  );

  app.enableVersioning({
    type: VersioningType.URI,
  });

  // Configure Swagger
  const config = new DocumentBuilder()
    .setTitle("Shared Code API")
    .setDescription("The Shared Code API documentation")
    .setVersion(version)
    .addBearerAuth(
      {
        type: "http",
        scheme: "bearer",
        name: "JWT",
        in: "header",
      },
      "access-token"
    )
    .build();

  if (process.env.ENVIRONMENT !== "production") {
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup("docs", app, document, {
      customSiteTitle: "Shared Code API Docs",
      explorer: true,
      swaggerOptions: {
        persistAuthorization: true,
      },
    });
  }
}
