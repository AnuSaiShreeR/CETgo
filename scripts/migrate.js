const { Pool, neonConfig } = require('@neondatabase/serverless');
const fs = require('fs');
const path = require('path');
const ws = require('ws');

// Configure WebSocket for Neon
neonConfig.webSocketConstructor = ws;

// Ensure we have a DATABASE_URL
if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL environment variable is required');
  process.exit(1);
}

async function main() {
  console.log('Connecting to database...');
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  
  try {
    // Get a client from the pool
    const client = await pool.connect();
    
    try {
      console.log('Creating tables...');
      
      // Create users table
      await client.query(`
        CREATE TABLE IF NOT EXISTS users (
          id SERIAL PRIMARY KEY,
          username TEXT NOT NULL,
          email TEXT NOT NULL UNIQUE,
          password TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        );
      `);
      console.log('Created users table');
      
      // Create colleges table
      await client.query(`
        CREATE TABLE IF NOT EXISTS colleges (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          code TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        );
      `);
      console.log('Created colleges table');
      
      // Create branches table
      await client.query(`
        CREATE TABLE IF NOT EXISTS branches (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          code TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        );
      `);
      console.log('Created branches table');
      
      // Create categories table
      await client.query(`
        CREATE TABLE IF NOT EXISTS categories (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        );
      `);
      console.log('Created categories table');
      
      // Create quotas table
      await client.query(`
        CREATE TABLE IF NOT EXISTS quotas (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        );
      `);
      console.log('Created quotas table');
      
      // Create college_branches table
      await client.query(`
        CREATE TABLE IF NOT EXISTS college_branches (
          id SERIAL PRIMARY KEY,
          college_id INTEGER NOT NULL REFERENCES colleges(id),
          branch_id INTEGER NOT NULL REFERENCES branches(id),
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        );
      `);
      console.log('Created college_branches table');
      
      // Create cutoffs table
      await client.query(`
        CREATE TABLE IF NOT EXISTS cutoffs (
          id SERIAL PRIMARY KEY,
          college_id INTEGER NOT NULL REFERENCES colleges(id),
          branch_id INTEGER NOT NULL REFERENCES branches(id),
          category_id INTEGER NOT NULL REFERENCES categories(id),
          quota_id INTEGER NOT NULL REFERENCES quotas(id),
          year INTEGER NOT NULL,
          cutoff_rank INTEGER NOT NULL,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        );
      `);
      console.log('Created cutoffs table');
      
      // Create seat_distributions table
      await client.query(`
        CREATE TABLE IF NOT EXISTS seat_distributions (
          id SERIAL PRIMARY KEY,
          college_id INTEGER NOT NULL REFERENCES colleges(id),
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        );
      `);
      console.log('Created seat_distributions table');
      
      // Create seat_distribution_details table
      await client.query(`
        CREATE TABLE IF NOT EXISTS seat_distribution_details (
          id SERIAL PRIMARY KEY,
          seat_distribution_id INTEGER NOT NULL REFERENCES seat_distributions(id),
          category_id INTEGER NOT NULL REFERENCES categories(id),
          percentage INTEGER NOT NULL,
          color TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        );
      `);
      console.log('Created seat_distribution_details table');
      
      // Create user_preferences table
      await client.query(`
        CREATE TABLE IF NOT EXISTS user_preferences (
          id SERIAL PRIMARY KEY,
          user_id INTEGER NOT NULL REFERENCES users(id),
          preferred_category_id INTEGER REFERENCES categories(id),
          preferred_quota_id INTEGER REFERENCES quotas(id),
          preferred_branch_id INTEGER REFERENCES branches(id),
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        );
      `);
      console.log('Created user_preferences table');
      
      // Create predictions table
      await client.query(`
        CREATE TABLE IF NOT EXISTS predictions (
          id SERIAL PRIMARY KEY,
          user_id INTEGER NOT NULL REFERENCES users(id),
          rank INTEGER NOT NULL,
          category_id INTEGER NOT NULL REFERENCES categories(id),
          quota_id INTEGER NOT NULL REFERENCES quotas(id),
          result TEXT,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        );
      `);
      console.log('Created predictions table');
      
      // Create prediction_preferences table
      await client.query(`
        CREATE TABLE IF NOT EXISTS prediction_preferences (
          id SERIAL PRIMARY KEY,
          prediction_id INTEGER NOT NULL REFERENCES predictions(id),
          college_id INTEGER NOT NULL REFERENCES colleges(id),
          branch_id INTEGER NOT NULL REFERENCES branches(id),
          "order" INTEGER NOT NULL,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        );
      `);
      console.log('Created prediction_preferences table');
      
      // Create mistakes table
      await client.query(`
        CREATE TABLE IF NOT EXISTS mistakes (
          id SERIAL PRIMARY KEY,
          title TEXT NOT NULL,
          description TEXT NOT NULL,
          icon TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        );
      `);
      console.log('Created mistakes table');
      
      console.log('All tables created successfully!');
    } finally {
      // Release the client back to the pool
      client.release();
    }
  } catch (err) {
    console.error('Error creating tables:', err);
    process.exit(1);
  } finally {
    // Close the pool
    await pool.end();
  }
}

main().catch(console.error);