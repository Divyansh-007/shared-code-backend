// libs/logger/src/lib/logger.middleware.ts

import { Injectable, NestMiddleware } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";
import { CustomLogger } from "./logger.service";

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  constructor(private readonly logger: CustomLogger) {}

  private static readonly methods = [
    "get",
    "head",
    "put",
    "patch",
    "post",
    "delete",
    "options",
  ];

  use(req: Request, res: Response, next: NextFunction) {
    const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;
    const isApiRequest =
      LoggerMiddleware.methods.includes(req.method.toLowerCase()) &&
      !req.originalUrl.includes("/docs");
    const isFetchXHR =
      req.method.toLowerCase() === "get" ||
      req.headers["content-type"]?.includes("application/json");

    if (isApiRequest && isFetchXHR) {
      const basePath =
        req.originalUrl === "/"
          ? "AppService"
          : (req.originalUrl.split("/")[1] || "Unknown").toUpperCase();
      this.logger?.logRequestDetails(
        basePath,
        String(ip),
        req.method,
        req.originalUrl
      );
    }
    next();
  }

  static create(logger: CustomLogger) {
    return (req: Request, res: Response, next: NextFunction) => {
      const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;
      const isApiRequest =
        LoggerMiddleware.methods.includes(req.method.toLowerCase()) &&
        !req.originalUrl.includes("/docs");
      const isFetchXHR =
        req.method.toLowerCase() === "get" ||
        req.headers["content-type"]?.includes("application/json");

      if (isApiRequest && isFetchXHR) {
        const basePath =
          req.originalUrl === "/"
            ? "AppService"
            : (req.originalUrl.split("/")[1] || "Unknown").toUpperCase();
        logger?.logRequestDetails(
          basePath,
          String(ip),
          req.method,
          req.originalUrl
        );
      }
      next();
    };
  }
}
