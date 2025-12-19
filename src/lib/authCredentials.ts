let currentCredentials: {
  username: string
  password: string
} | null = null

export function setBasicAuthCredentials(username: string, password: string) {
  currentCredentials = { username, password }
}

export function clearBasicAuthCredentials() {
  currentCredentials = null
}

export function getBasicAuthHeader(): string | null {
  if (!currentCredentials) return null
  const token = btoa(`${currentCredentials.username}:${currentCredentials.password}`)
  return `Basic ${token}`
}


