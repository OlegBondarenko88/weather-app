import { cookies } from 'next/headers';

const GUEST_USER_COOKIE = 'weather_guest_user_id';
const GUEST_USER_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;

export async function getOrCreateGuestUserId(): Promise<string> {
  const cookieStore = await cookies();
  const existingUserId = cookieStore.get(GUEST_USER_COOKIE)?.value;

  if (existingUserId) {
    return existingUserId;
  }

  const guestUserId = crypto.randomUUID();

  cookieStore.set(GUEST_USER_COOKIE, guestUserId, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: GUEST_USER_MAX_AGE_SECONDS,
  });

  return guestUserId;
}
