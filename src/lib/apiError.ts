import type { AxiosError } from 'axios'

export type ApiError = {
  status?: number
  message: string
  details?: unknown
  raw?: unknown
}

function extractMessageFromData(data: unknown): string | undefined {
  if (!data) return undefined

  if (typeof data === 'string') {
    return data
  }

  if (typeof data === 'object') {
    const maybeRecord = data as Record<string, unknown>
    const candidates = ['message', 'error', 'title']
    for (const key of candidates) {
      const value = maybeRecord[key]
      if (typeof value === 'string' && value.trim().length > 0) {
        return value
      }
    }
  }

  return undefined
}

export function normalizeApiError(error: unknown): ApiError {
  const axiosError = error as AxiosError

  if (axiosError && axiosError.isAxiosError) {
    const status = axiosError.response?.status
    const data = axiosError.response?.data

    const messageFromData = extractMessageFromData(data)

    let fallbackMessage = 'Unexpected error while communicating with server.'

    if (status === 400) fallbackMessage = 'Request was rejected by the server. Please check the input and try again.'
    else if (status === 401) fallbackMessage = 'Your session is not authorized. Please sign in again.'
    else if (status === 403) fallbackMessage = 'You do not have permission to perform this action.'
    else if (status === 404) fallbackMessage = 'The requested resource was not found.'
    else if (status && status >= 500) {
      fallbackMessage = 'The server encountered an error. Please try again in a moment.'
    }

    return {
      status,
      message: messageFromData ?? fallbackMessage,
      details: data,
      raw: error,
    }
  }

  return {
    message: 'An unexpected error occurred.',
    raw: error,
  }
}


