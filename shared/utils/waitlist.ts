export function isWaitlistEmail(email: string) {
  return email.length <= 254 && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)
}

export type WaitlistSource = 'landing' | 'premium' | 'quiz'
