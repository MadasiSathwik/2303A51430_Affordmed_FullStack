export type LoggerStack = 'frontend' | 'backend'
export type LoggerLevel = 'debug' | 'info' | 'warn' | 'error' | 'fatal'
export type LoggerPackage =
  | 'api'
  | 'component'
  | 'hook'
  | 'page'
  | 'state'
  | 'style'
  | 'auth'
  | 'config'
  | 'middleware'
  | 'utils'

export interface LoggerPayload {
  stack: LoggerStack
  level: LoggerLevel
  package: LoggerPackage
  message: string
}
