import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const env = createEnv({
  server: {
    DOMAIN: z.string(),
    NODE_ENV: z.string(),
    GOOGLE_CLIENT_ID: z.string(),
    GOOGLE_SECRET: z.string(),
    SECRET: z.string(),
    DB_USER: z.string(),
    DB_PASS: z.string(),
    DB_HOST: z.string(),
    DB_NAME: z.string(),
    APP_NAME: z.string(),
    BASE_DIR: z.string(),
    REDIS_URL: z.string(),
  },
  client: {},
  experimental__runtimeEnv: {},
});
