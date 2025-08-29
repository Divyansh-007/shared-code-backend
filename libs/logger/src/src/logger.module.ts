// libs/logger/src/lib/logger.module.ts

import { Module, DynamicModule } from '@nestjs/common';
import { CustomLogger } from './logger.service';

@Module({})
export class LoggerModule {
  static forRoot(enabled = true): DynamicModule {
    return {
      module: LoggerModule,
      providers: [
        {
          provide: CustomLogger,
          useFactory: () => new CustomLogger(enabled),
        },
      ],
      exports: [CustomLogger],
    };
  }
}
