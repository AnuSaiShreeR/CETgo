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
const colleges = [
  { name: "National Institute of Technology Karnataka, Surathkal", code: "NITK" },
  { name: "National Institute of Technology, Trichy", code: "NITT" },
  { name: "R.V. College of Engineering, Bangalore", code: "RVCE" },
  { name: "BMS College of Engineering, Bangalore", code: "BMSCE" }
];

const branches = [
  { name: "Computer Science and Engineering", code: "CSE" },
  { name: "Electronics and Communication Engineering", code: "ECE" },
  { name: "Electrical and Electronics Engineering", code: "EEE" },
  { name: "Mechanical Engineering", code: "ME" },
  { name: "Civil Engineering", code: "CE" }
];

async function main() {
  console.log('Connecting to database...');
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  
  try {
    // Get a client from the pool
    const client = await pool.connect();
    
    try {
      console.log('Seeding colleges and branches...');
      
      // Insert colleges
      for (const college of colleges) {
        await client.query(
          'INSERT INTO colleges (name, code) VALUES ($1, $2) ON CONFLICT DO NOTHING',
          [college.name, college.code]
        );
      }
      console.log('Colleges seeded');
      
      // Insert branches
      for (const branch of branches) {
        await client.query(
          'INSERT INTO branches (name, code) VALUES ($1, $2) ON CONFLICT DO NOTHING',
          [branch.name, branch.code]
        );
      }
      console.log('Branches seeded');
      
      // Insert college-branch relationships
      const collegeResults = await client.query('SELECT id FROM colleges');
      const branchResults = await client.query('SELECT id FROM branches');
      
      for (const college of collegeResults.rows) {
        for (const branch of branchResults.rows) {
          await client.query(
            'INSERT INTO college_branches (college_id, branch_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
            [college.id, branch.id]
          );
        }
      }
      console.log('College-branch relationships seeded');
      
      console.log('Colleges and branches seeded successfully!');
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