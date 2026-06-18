import axios from 'axios'
import { config } from '../config/env'

const authUrl = `${config.apiBaseUrl}`

export const register = async (): Promise<void> => {
  await axios.post(`${authUrl}/register`, {
    clientId: config.clientId,
    clientSecret: config.clientSecret,
    accessCode: config.accessCode,
  })
}

export const auth = async (): Promise<string> => {
  if (config.accessToken) {
    return config.accessToken
  }

  const response = await axios.post(`${authUrl}/auth`, {
    clientId: config.clientId,
    clientSecret: config.clientSecret,
    accessCode: config.accessCode,
  })

  const token = response.data?.accessToken ?? ''
  if (!token) {
    throw new Error('Authentication failed: missing access token')
  }

  return token
}
