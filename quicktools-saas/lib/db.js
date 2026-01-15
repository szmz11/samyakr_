// Simple JSON-based database for easy deployment
// In production, you can upgrade to PostgreSQL/MongoDB
import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

const DATA_DIR = path.join(process.cwd(), 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const USAGE_FILE = path.join(DATA_DIR, 'usage.json');

// Ensure data directory exists
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

// Read JSON file
function readJsonFile(filePath, defaultValue = []) {
  ensureDataDir();
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
  }
  return defaultValue;
}

// Write JSON file
function writeJsonFile(filePath, data) {
  ensureDataDir();
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// User operations
export function getUsers() {
  return readJsonFile(USERS_FILE, []);
}

export function getUserById(id) {
  const users = getUsers();
  return users.find(u => u.id === id);
}

export function getUserByEmail(email) {
  const users = getUsers();
  return users.find(u => u.email === email.toLowerCase());
}

export async function createUser(email, password) {
  const users = getUsers();
  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    id: uuidv4(),
    email: email.toLowerCase(),
    password: hashedPassword,
    plan: 'free', // free or premium
    stripeCustomerId: null,
    stripeSubscriptionId: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  users.push(newUser);
  writeJsonFile(USERS_FILE, users);
  return newUser;
}

export async function validatePassword(user, password) {
  return bcrypt.compare(password, user.password);
}

export function updateUser(id, updates) {
  const users = getUsers();
  const index = users.findIndex(u => u.id === id);
  if (index !== -1) {
    users[index] = { ...users[index], ...updates, updatedAt: new Date().toISOString() };
    writeJsonFile(USERS_FILE, users);
    return users[index];
  }
  return null;
}

// Usage tracking
export function getUsage() {
  return readJsonFile(USAGE_FILE, {});
}

export function getUserUsage(userId, date = new Date().toISOString().split('T')[0]) {
  const usage = getUsage();
  const key = `${userId}:${date}`;
  return usage[key] || { pdfTools: 0, imageTools: 0, textTools: 0 };
}

export function incrementUsage(userId, toolType) {
  const usage = getUsage();
  const date = new Date().toISOString().split('T')[0];
  const key = `${userId}:${date}`;

  if (!usage[key]) {
    usage[key] = { pdfTools: 0, imageTools: 0, textTools: 0 };
  }

  usage[key][toolType] = (usage[key][toolType] || 0) + 1;
  writeJsonFile(USAGE_FILE, usage);
  return usage[key];
}

// Usage limits
export const LIMITS = {
  free: {
    pdfTools: 3,
    imageTools: 5,
    textTools: 10,
  },
  premium: {
    pdfTools: Infinity,
    imageTools: Infinity,
    textTools: Infinity,
  },
};

export function canUseTools(userId, toolType) {
  const user = getUserById(userId);
  if (!user) return { allowed: false, reason: 'User not found' };

  const plan = user.plan || 'free';
  const limits = LIMITS[plan];
  const usage = getUserUsage(userId);

  if (usage[toolType] >= limits[toolType]) {
    return {
      allowed: false,
      reason: `Daily limit reached. Upgrade to Premium for unlimited access.`,
      current: usage[toolType],
      limit: limits[toolType],
    };
  }

  return {
    allowed: true,
    current: usage[toolType],
    limit: limits[toolType],
  };
}

// Anonymous usage tracking (for non-logged in users)
export function getAnonymousUsage(ip) {
  const usage = getUsage();
  const date = new Date().toISOString().split('T')[0];
  const key = `anon:${ip}:${date}`;
  return usage[key] || { pdfTools: 0, imageTools: 0, textTools: 0 };
}

export function incrementAnonymousUsage(ip, toolType) {
  const usage = getUsage();
  const date = new Date().toISOString().split('T')[0];
  const key = `anon:${ip}:${date}`;

  if (!usage[key]) {
    usage[key] = { pdfTools: 0, imageTools: 0, textTools: 0 };
  }

  usage[key][toolType] = (usage[key][toolType] || 0) + 1;
  writeJsonFile(USAGE_FILE, usage);
  return usage[key];
}

export function canAnonymousUse(ip, toolType) {
  const limits = { pdfTools: 2, imageTools: 3, textTools: 5 };
  const usage = getAnonymousUsage(ip);

  if (usage[toolType] >= limits[toolType]) {
    return {
      allowed: false,
      reason: `Free limit reached. Sign up for more daily uses or upgrade to Premium for unlimited access.`,
      current: usage[toolType],
      limit: limits[toolType],
    };
  }

  return {
    allowed: true,
    current: usage[toolType],
    limit: limits[toolType],
  };
}
