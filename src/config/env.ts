type Env = {
  apiBaseUrl: string
  accessCode: string
  clientId: string
  clientSecret: string
  accessToken: string
}

const isTest = import.meta.env.MODE === 'test'
const requiredEnv = ['VITE_API_BASE_URL', 'VITE_ACCESS_CODE', 'VITE_CLIENT_ID', 'VITE_CLIENT_SECRET'] as const

const envValues = {
  VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL ?? '',
  VITE_ACCESS_CODE: import.meta.env.VITE_ACCESS_CODE ?? '',
  VITE_CLIENT_ID: import.meta.env.VITE_CLIENT_ID ?? '',
  VITE_CLIENT_SECRET: import.meta.env.VITE_CLIENT_SECRET ?? '',
  VITE_ACCESS_TOKEN: import.meta.env.VITE_ACCESS_TOKEN ?? '',
}

const missing = requiredEnv.filter((key) => !envValues[key].trim())
if (missing.length > 0 && !isTest) {
  throw new Error(`Missing required environment variables: ${missing.join(', ')}`)
}

const maskSecret = (value: string) => {
  if (!value) return ''
  return value.length <= 8 ? '********' : `${value.slice(0, 4)}...${value.slice(-4)}`
}

export const config: Env = {
  apiBaseUrl: envValues.VITE_API_BASE_URL,
  accessCode: envValues.VITE_ACCESS_CODE,
  clientId: envValues.VITE_CLIENT_ID,
  clientSecret: envValues.VITE_CLIENT_SECRET,
  accessToken: envValues.VITE_ACCESS_TOKEN,
}

export const maskedConfig = {
  apiBaseUrl: config.apiBaseUrl,
  accessCode: maskSecret(config.accessCode),
  clientId: maskSecret(config.clientId),
  clientSecret: maskSecret(config.clientSecret),
  accessToken: maskSecret(config.accessToken),
}
