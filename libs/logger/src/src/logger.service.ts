import { Injectable, LoggerService } from '@nestjs/common';
import * as chalk from 'chalk';

@Injectable()
export class CustomLogger implements LoggerService {
  private readonly isEnabled: boolean;
  private readonly useStdout: boolean;

  constructor(isEnabled: boolean = true) {
    this.isEnabled = isEnabled;

    // Check if USE_STDOUT environment variable is set to 'true'
    this.useStdout = (process.env.USE_STDOUT || 'false').toLowerCase() === 'true';
  }

  private getFormattedDate(date: Date = new Date()): string {
    return date.toLocaleString('en-US', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  }

  private formatLog(level: string, context: string, message: string, levelPadding: number = 14): string {
    const paddedLevel = `[${level}]`.padEnd(levelPadding);
    const paddedContext = `[${context}]`.padEnd(12);
    const paddedTimestamp = this.getFormattedDate().padEnd(26);

    return `${paddedLevel}- ${paddedTimestamp} ${paddedContext} ${message}`;
  }

  private writeOutput(message: string, level: 'log' | 'warn' | 'error' | 'debug') {
    if (this.useStdout) {
      // Use process.stdout/process.stderr when USE_STDOUT=true
      const output = level === 'error' ? process.stderr : process.stdout;
      // Add newline for stdout/stderr since they don't add it automatically like console methods
      output.write(message + '\n');
    } else {
      // Use console methods when USE_STDOUT=false or not set
      // Remove the newline from message since console methods add it automatically
      const messageWithoutNewline = message.replace(/\n$/, '');
      switch (level) {
        case 'log':
          console.log(messageWithoutNewline);
          break;
        case 'warn':
          console.warn(messageWithoutNewline);
          break;
        case 'error':
          console.error(messageWithoutNewline);
          break;
        case 'debug':
          console.debug(messageWithoutNewline);
          break;
      }
    }
  }

  log(message: string, context = 'AppService') {
    if (!this.isEnabled) return;
    this.writeOutput(chalk.white(this.formatLog('LOG', context, message)), 'log');
  }

  warn(message: string, context = 'AppService') {
    if (!this.isEnabled) return;
    this.writeOutput(chalk.yellow(this.formatLog('WARN', context, message)), 'warn');
  }

  error(message: string, context = 'AppService', trace?: string) {
    if (!this.isEnabled) return;
    let formattedMessage = chalk.red(this.formatLog('ERROR', context, message));
    if (trace) {
      formattedMessage += chalk.red(trace);
    }
    this.writeOutput(formattedMessage, 'error');
  }

  debug(message: string, context = 'AppService') {
    if (!this.isEnabled) return;
    this.writeOutput(chalk.gray(this.formatLog('DEBUG', context, message)), 'debug');
  }

  verbose(message: string, context = 'AppService') {
    if (!this.isEnabled) return;
    this.writeOutput(chalk.cyan(this.formatLog('VERBOSE', context, message)), 'debug');
  }

  info(message: string, context = 'AppService') {
    if (!this.isEnabled) return;
    this.writeOutput(chalk.blue(this.formatLog('INFO', context, message)), 'log');
  }

  logRequestDetails(context: string, ip: string, method: string, url: string) {
    if (!this.isEnabled) return;

    const paddedLevel = `[REQUEST]`.padEnd(14);
    const paddedContext = `[${context}]`.padEnd(12);
    const paddedTimestamp = this.getFormattedDate().padEnd(26);

    const message = `IP: ${ip.padEnd(4)} - ${method.toUpperCase()} ${url}`;
    this.writeOutput(chalk.blue(`${paddedLevel}- ${paddedTimestamp} ${paddedContext} ${message}`), 'log');
  }
}
