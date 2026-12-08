import 'dotenv/config';

// Cookie settings shared by the login routes and requireLogin.
export const COOKIE_NAME = 'session';

const minutes = Number(process.env.JWT_EXPIRES_MINUTES) || 10;
export const expiresSeconds = Math.round(minutes * 60);

export const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
};
