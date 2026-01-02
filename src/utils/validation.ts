export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function validatePhone(phone: string | number): boolean {
  const phoneStr = String(phone)
  return /^\d{10,15}$/.test(phoneStr)
}

export function validateUsername(username: string): boolean {
  // Username should be alphanumeric, underscore, hyphen, 3-30 chars
  return /^[a-zA-Z0-9_-]{3,30}$/.test(username)
}

export function validatePassword(password: string): boolean {
  // At least 6 characters (backend doesn't specify, so we use reasonable minimum)
  return password.length >= 6
}

export function getValidationError(field: string, value: unknown): string | null {
  if (typeof value === 'string' && value.trim().length === 0) {
    return `${field} is required.`
  }

  if (field.toLowerCase().includes('email')) {
    if (typeof value === 'string' && !validateEmail(value)) {
      return 'Please enter a valid email address.'
    }
  }

  if (field.toLowerCase().includes('phone')) {
    if (!validatePhone(value as string | number)) {
      return 'Please enter a valid phone number (10-15 digits).'
    }
  }

  if (field.toLowerCase().includes('username')) {
    if (typeof value === 'string' && !validateUsername(value)) {
      return 'Username must be 3-30 characters, alphanumeric with underscores or hyphens.'
    }
  }

  if (field.toLowerCase().includes('password')) {
    if (typeof value === 'string' && !validatePassword(value)) {
      return 'Password must be at least 6 characters long.'
    }
  }

  return null
}

