import 'dotenv/config';

const requiredEnv = ['DATABASE_URL', 'JWT_SECRET'] as const;

for (const name of requiredEnv) {
  const value = process.env[name];
  if (!value || !value.trim()) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
}
