import { config } from '../../config/env'
import type { LoggerLevel, LoggerPackage, LoggerPayload, LoggerStack } from './types'

const sanitizeMessage = (value: string) => value.replace(/(Bearer\s+)[^\s]+/gi, '$1[REDACTED]').replace(/(\b\w*token\b|\b\w*secret\b)/gi, '[REDACTED]')

const sendLog = async (payload: LoggerPayload) => {
  try {
    await fetch(`${config.apiBaseUrl}/logs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      keepalive: true,
    })
  } catch {
    // fail open
  }
}

export const logger = {
  log: (stack: LoggerStack, pkg: LoggerPackage, message: string, level: LoggerLevel) => {
    const sanitized = sanitizeMessage(message)
    void sendLog({ stack, level, package: pkg, message: sanitized })
  },
  debug: (stack: LoggerStack, pkg: LoggerPackage, message: string) => logger.log(stack, pkg, message, 'debug'),
  info: (stack: LoggerStack, pkg: LoggerPackage, message: string) => logger.log(stack, pkg, message, 'info'),
  warn: (stack: LoggerStack, pkg: LoggerPackage, message: string) => logger.log(stack, pkg, message, 'warn'),
  error: (stack: LoggerStack, pkg: LoggerPackage, message: string) => logger.log(stack, pkg, message, 'error'),
  fatal: (stack: LoggerStack, pkg: LoggerPackage, message: string) => logger.log(stack, pkg, message, 'fatal'),
}
