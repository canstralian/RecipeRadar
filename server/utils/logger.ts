
interface LogData {
  message: string;
  level: "info" | "warn" | "error" | "debug";
  timestamp: string;
  [key: string]: any;
}

class Logger {
  private formatLog(level: LogData["level"], message: string, meta: Record<string, any> = {}): LogData {
    return {
      message,
      level,
      timestamp: new Date().toISOString(),
      ...meta,
    };
  }

  info(message: string, meta?: Record<string, any>): void {
    const log = this.formatLog("info", message, meta);
    console.log(JSON.stringify(log));
  }

  warn(message: string, meta?: Record<string, any>): void {
    const log = this.formatLog("warn", message, meta);
    console.warn(JSON.stringify(log));
  }

  error(message: string, error?: Error, meta?: Record<string, any>): void {
    const log = this.formatLog("error", message, {
      ...meta,
      ...(error && {
        error: {
          message: error.message,
          stack: error.stack,
          name: error.name,
        },
      }),
    });
    console.error(JSON.stringify(log));
  }

  debug(message: string, meta?: Record<string, any>): void {
    if (process.env.NODE_ENV === "development") {
      const log = this.formatLog("debug", message, meta);
      console.debug(JSON.stringify(log));
    }
  }
}

export const logger = new Logger();
