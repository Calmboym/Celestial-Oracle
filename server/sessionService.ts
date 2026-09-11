import crypto from 'crypto';
import { Request, Response, NextFunction } from 'express';
import { db } from './db/index';

const SESSION_COOKIE_NAME = 'celestial_session';
const DEFAULT_SESSION_SECRET = 'celestial_secure_session_secret_default_2026';

export function getSessionSecret(): string {
  return process.env.SESSION_SECRET || process.env.ADMIN_SECRET_KEY || DEFAULT_SESSION_SECRET;
}

export function getAdminSecretKey(): string {
  return process.env.ADMIN_SECRET_KEY || 'celestial_admin_secret_2026';
}

export interface SessionPayload {
  userId: string;
  role: string;
  iat: number;
  exp: number;
  nonce: string;
}

/**
 * Creates a cryptographically signed HMAC-SHA256 session token.
 */
export function createSignedSessionToken(
  userId: string,
  role: string = 'user',
  expiresInMs: number = 7 * 24 * 60 * 60 * 1000 // 7 days
): string {
  const secret = getSessionSecret();
  const now = Date.now();
  const payload: SessionPayload = {
    userId,
    role,
    iat: now,
    exp: now + expiresInMs,
    nonce: crypto.randomBytes(16).toString('hex')
  };

  const payloadBase64 = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', secret)
    .update(payloadBase64)
    .digest('base64url');

  return `${payloadBase64}.${signature}`;
}

/**
 * Verifies a cryptographically signed HMAC-SHA256 session token with timing-safe comparison.
 */
export function verifySessionToken(token: string): SessionPayload | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [payloadBase64, providedSig] = parts;
  const secret = getSessionSecret();

  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(payloadBase64)
    .digest('base64url');

  const providedSigBuf = Buffer.from(providedSig);
  const expectedSigBuf = Buffer.from(expectedSig);

  if (
    providedSigBuf.length !== expectedSigBuf.length ||
    !crypto.timingSafeEqual(providedSigBuf, expectedSigBuf)
  ) {
    return null;
  }

  try {
    const payload: SessionPayload = JSON.parse(
      Buffer.from(payloadBase64, 'base64url').toString('utf8')
    );
    if (!payload.userId || !payload.exp || Date.now() > payload.exp) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

/**
 * Sets a secure HttpOnly session cookie on the response.
 */
export function setSessionCookie(res: Response, token: string): void {
  const isProduction = process.env.NODE_ENV === 'production';
  res.cookie(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/'
  });
}

/**
 * Clears the session cookie on logout.
 */
export function clearSessionCookie(res: Response): void {
  res.clearCookie(SESSION_COOKIE_NAME, {
    path: '/',
    sameSite: 'lax'
  });
}

export interface AuthenticatedRequest extends Request {
  auth?: {
    userId: string;
    role: string;
    isDirectAdminSecret?: boolean;
  };
}

/**
 * Extracts and verifies session token from cookies or authorization headers.
 * NEVER trusts unauthenticated x-user-id or ?userId= headers for identity.
 */
export function sessionMiddleware(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const cookieToken = req.cookies?.[SESSION_COOKIE_NAME];
  const customHeaderToken = req.headers['x-session-token'] as string | undefined;
  const authHeader = req.headers['authorization'];
  let bearerToken: string | undefined;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    bearerToken = authHeader.substring(7).trim();
  }

  // 1. Check direct ADMIN_SECRET_KEY in headers for automated CLI/API operations
  const adminSecret = getAdminSecretKey();
  const directAdminHeader = req.headers['x-admin-token'] as string | undefined;
  if (
    (directAdminHeader && directAdminHeader === adminSecret) ||
    (bearerToken && bearerToken === adminSecret)
  ) {
    req.auth = {
      userId: 'admin_cli',
      role: 'admin',
      isDirectAdminSecret: true
    };
    return next();
  }

  // 2. Resolve token from cookie or headers
  const tokenToVerify = cookieToken || customHeaderToken || (bearerToken !== adminSecret ? bearerToken : undefined);
  if (tokenToVerify) {
    const verified = verifySessionToken(tokenToVerify);
    if (verified) {
      req.auth = {
        userId: verified.userId,
        role: verified.role
      };
      return next();
    }
  }

  // No valid session established
  req.auth = undefined;
  next();
}

/**
 * Enforces authenticated session.
 */
export function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  if (!req.auth || !req.auth.userId) {
    res.status(401).json({ error: 'Unauthorized: Valid authenticated session required.' });
    return;
  }
  next();
}

/**
 * Enforces admin authorization.
 * Strict RBAC: Requires either direct ADMIN_SECRET_KEY or verified user session with role === 'admin' in database.
 */
export async function requireAdmin(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    // 1. Direct admin secret token authorized
    if (req.auth?.isDirectAdminSecret) {
      return next();
    }

    // 2. Must possess an authenticated session
    if (!req.auth || !req.auth.userId) {
      res.status(401).json({
        error: 'Unauthorized: Authentication required to access administrative resources.'
      });
      return;
    }

    // 3. Authoritatively load user from PostgreSQL to verify role
    const user = await db.getUser(req.auth.userId);
    if (!user || user.role !== 'admin') {
      res.status(403).json({
        error: 'Forbidden: Insufficient privileges. Administrator role required.'
      });
      return;
    }

    // User is verified admin
    next();
  } catch (err: any) {
    res.status(500).json({ error: `Internal authorization error: ${err.message}` });
  }
}
