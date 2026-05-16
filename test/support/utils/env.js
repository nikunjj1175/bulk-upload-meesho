import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

const REQUIRED = ['MEESHO_LOGIN_URL', 'MEESHO_EMAIL', 'MEESHO_PASSWORD'];

export function getRootDir() {
  return rootDir;
}

export function validateEnv() {
  const missing = REQUIRED.filter((key) => !process.env[key]?.trim());
  if (missing.length) {
    throw new Error(
      `Missing .env variables: ${missing.join(', ')}. Copy .env.example to .env and fill values.`,
    );
  }
}

export function resolveFromRoot(relativePath) {
  return path.resolve(rootDir, relativePath.replace(/^\.\//, ''));
}

export function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}
