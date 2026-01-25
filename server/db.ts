// import { Pool, neonConfig } from '@neondatabase/serverless';
// import { drizzle } from 'drizzle-orm/neon-serverless';
// import ws from "ws";
// import * as schema from "../shared/schema";
// import dotenv from 'dotenv';
// dotenv.config({ path: ".env.local" });

// neonConfig.webSocketConstructor = ws;
// console.log('DATABASE_URL:', process.env.DATABASE_URL);

// if (!process.env.DATABASE_URL) {
//   throw new Error(
//     "DATABASE_URL must be set. Did you forget to provision a database?",
//   );
// }

// export const pool = new Pool({ connectionString: process.env.DATABASE_URL });
// export const db = drizzle({ client: pool, schema });

import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from 'ws';
import * as schema from '../shared/schema';

const USE_MOCK = process.env.USE_MOCK === 'true';

neonConfig.webSocketConstructor = ws;

// Declare once, export once
let pool: Pool | null = null;
let db: any = null;

if (USE_MOCK) {
  console.log('🟡 DB disabled (USE_MOCK=true)');
} else {
  if (!process.env.DATABASE_URL) {
    throw new Error(
      'DATABASE_URL must be set. Did you forget to provision a database?'
    );
  }

  console.log('🟢 Initializing Neon DB');

  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  db = drizzle({ client: pool, schema });
}

// ✅ valid CJS / TS export
export { pool, db };


