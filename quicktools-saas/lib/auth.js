import jwt from 'jsonwebtoken';
import { parse } from 'cookie';
import { getUserById } from './db';

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production';
const TOKEN_NAME = 'quicktools_token';

export function createToken(user) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      plan: user.plan,
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}

export function getTokenFromRequest(req) {
  // Check Authorization header
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }

  // Check cookies
  const cookies = req.headers.cookie;
  if (cookies) {
    const parsedCookies = parse(cookies);
    return parsedCookies[TOKEN_NAME];
  }

  return null;
}

export function getUserFromRequest(req) {
  const token = getTokenFromRequest(req);
  if (!token) return null;

  const decoded = verifyToken(token);
  if (!decoded) return null;

  // Get fresh user data
  const user = getUserById(decoded.id);
  if (!user) return null;

  // Don't return password
  const { password, ...safeUser } = user;
  return safeUser;
}

export function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  const ip = forwarded ? forwarded.split(',')[0].trim() : req.socket?.remoteAddress || 'unknown';
  return ip;
}

export function setTokenCookie(res, token) {
  res.setHeader(
    'Set-Cookie',
    `${TOKEN_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}`
  );
}

export function clearTokenCookie(res) {
  res.setHeader(
    'Set-Cookie',
    `${TOKEN_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
  );
}
