type LogMeta = Record<string, unknown>;

const write = (level: 'info' | 'warn' | 'error', message: string, meta?: LogMeta) => {
  const payload = { level, message, timestamp: new Date().toISOString(), ...meta };
  console[level === 'error' ? 'error' : level](JSON.stringify(payload));
};

export const logger = {
  info: (message: string, meta?: LogMeta) => write('info', message, meta),
  warn: (message: string, meta?: LogMeta) => write('warn', message, meta),
  error: (message: string, meta?: LogMeta) => write('error', message, meta)
};
