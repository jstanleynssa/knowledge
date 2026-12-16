import { cookies } from 'next/headers'
import { verifyApplicationToken } from './celp-tokens'

/** Call from server components/actions to get the current applicationId from cookie. */
export async function getApplicationId(): Promise<string | null> {
  const store = await cookies()
  const token = store.get('celp_app_token')?.value
  if (!token) return null
  const result = verifyApplicationToken(token)
  return result?.applicationId ?? null
}
