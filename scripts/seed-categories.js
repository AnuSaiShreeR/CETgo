const { Pool, neonConfig } = require('@neondatabase/serverless');
const ws = require('ws');

// Configure WebSocket for Neon
neonConfig.webSocketConstructor = ws;

// Ensure we have a DATABASE_URL
if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL environment variable is required');
  process.exit(1);
}

// Sample data for seeding
const categories = [
  { name: "General Merit" },
  { name: "SC" },
  { name: "ST" },
  { name: "OBC" }
];

const quotas = [
  { name: "Home State" },
  { name: "Other State" }
];

async function main() {
  console.log('Connecting to database...');
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  
  try {
    // Get a client from the pool
    const client = await pool.connect();
    
    try {
      console.log('Seeding categories and quotas...');
      
      // Insert categories
      for (const category of categories) {
        await client.query(
          'INSERT INTO categories (name) VALUES ($1) ON CONFLICT DO NOTHING',
          [category.name]
        );
      }
      console.log('Categories seeded');
      
      // Insert quotas
      for (const quota of quotas) {
        await client.query(
          'INSERT INTO quotas (name) VALUES ($1) ON CONFLICT DO NOTHING',
          [quota.name]
        );
      }
      console.log('Quotas seeded');
      
      console.log('Categories and quotas seeded successfully!');
    } finally {
      // Release the client back to the pool
      client.release();
    }
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  } finally {
    // Close the pool
    await pool.end();
  }
}

main().catch(console.error);