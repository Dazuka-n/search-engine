import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..', '..');

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 3000,
  rootDir: ROOT_DIR,
  dataDir: path.join(ROOT_DIR, 'data'),
  dbPath: process.env.DB_PATH || path.join(ROOT_DIR, 'data', 'tools.db'),
  clientDistDir: path.join(ROOT_DIR, 'client', 'dist')
};
