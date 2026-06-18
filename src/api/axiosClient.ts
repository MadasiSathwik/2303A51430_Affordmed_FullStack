import axios, { type AxiosRequestHeaders } from 'axios'
import { config } from '../config/env'
import { logger } from '../shared/logger/logger'

const client = axios.create({
  baseURL: config.apiBaseUrl,
  timeout: 10000,
})

client.interceptors.request.use((request) => {
  const token = config.accessToken
  if (token) {
    request.headers = {
      ...(request.headers as AxiosRequestHeaders),
      Authorization: `Bearer ${token}`,
    } as AxiosRequestHeaders
  }

  logger.info('frontend', 'api', `Fetching ${request.method?.toUpperCase()} ${request.url}`)
  return request
})

client.interceptors.response.use(
  (response) => {
    const count = response.data?.length ?? 0
    logger.info('frontend', 'api', `Fetched ${count} notifications`)
    return response
  },
  async (error) => {
    const message = error?.message ?? 'Unknown API error'
    logger.error('frontend', 'api', message)
    const status = error?.response?.status
    if (status >= 500 && status < 600 && error.config && !error.config.__retryCount) {
      error.config.__retryCount = 0
      error.config.__retryCount += 1
      await new Promise((resolve) => setTimeout(resolve, 500))
      return client(error.config)
    }
    return Promise.reject(error)
  },
)

export default client
