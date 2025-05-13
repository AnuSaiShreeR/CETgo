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

const mistakes = [
  {
    title: "Not researching college cutoffs",
    description: "Many students don't research previous years' cutoff trends, leading to unrealistic expectations.",
    icon: "bookmark"
  },
  {
    title: "Ignoring placement statistics",
    description: "Don't just focus on the college name. Research their placement records and companies that visit.",
    icon: "business"
  },
  {
    title: "Following peers blindly",
    description: "Choosing a branch or college just because friends are going there can lead to regrets later.",
    icon: "people"
  },
  {
    title: "Not considering location",
    description: "College location affects job opportunities, internships, and industry exposure.",
    icon: "pin"
  }
];

async function main() {
  console.log('Connecting to database...');
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  
  try {
    // Get a client from the pool
    const client = await pool.connect();
    
    try {
      console.log('Seeding database...');
      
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
      
      // Insert mistakes
      for (const mistake of mistakes) {
        await client.query(
          'INSERT INTO mistakes (title, description, icon) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING',
          [mistake.title, mistake.description, mistake.icon]
        );
      }
      console.log('Mistakes seeded');
      
      // Create sample seat distributions
      const categoryResults = await client.query('SELECT id, name FROM categories');
      const categoryMap = categoryResults.rows.reduce((map, category) => {
        map[category.name] = category.id;
        return map;
      }, {});
      
      for (const college of collegeResults.rows) {
        // Insert seat distribution
        const seatDistResult = await client.query(
          'INSERT INTO seat_distributions (college_id) VALUES ($1) RETURNING id',
          [college.id]
        );
        
        const seatDistId = seatDistResult.rows[0].id;
        
        // Insert seat distribution details
        const colors = ['#4C8BF5', '#FF5722', '#8BC34A', '#9C27B0'];
        const percentages = [50, 20, 15, 15];
        
        for (let i = 0; i < categoryResults.rows.length; i++) {
          const category = categoryResults.rows[i];
          await client.query(
            'INSERT INTO seat_distribution_details (seat_distribution_id, category_id, percentage, color) VALUES ($1, $2, $3, $4)',
            [seatDistId, category.id, percentages[i], colors[i]]
          );
        }
      }
      console.log('Seat distributions seeded');
      
      // Insert sample cutoffs
      const quotaResults = await client.query('SELECT id FROM quotas');
      
      for (const college of collegeResults.rows) {
        for (const branch of branchResults.rows) {
          for (const category of categoryResults.rows) {
            for (const quota of quotaResults.rows) {
              // Generate a realistic cutoff rank between 100 and 15000
              // Higher ranked colleges and CS branch have lower ranks (better)
              const baseRank = college.id <= 2 ? 500 : 2000;
              const branchFactor = branch.id === 1 ? 1 : branch.id; // CS has lowest ranks
              const categoryFactor = category.name === 'General Merit' ? 1 : 1.5;
              const randomVariation = Math.floor(Math.random() * 500);
              
              const cutoffRank = Math.floor(baseRank * branchFactor * categoryFactor) + randomVariation;
              
              await client.query(
                'INSERT INTO cutoffs (college_id, branch_id, category_id, quota_id, year, cutoff_rank) VALUES ($1, $2, $3, $4, $5, $6)',
                [college.id, branch.id, category.id, quota.id, 2024, cutoffRank]
              );
            }
          }
        }
      }
      console.log('Cutoffs seeded');
      
      console.log('Database seeded successfully!');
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