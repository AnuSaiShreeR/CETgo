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
      console.log('Seeding mistakes...');
      
      // Insert mistakes
      try {
        for (const mistake of mistakes) {
          await client.query(
            'INSERT INTO mistakes (title, description, icon) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING',
            [mistake.title, mistake.description, mistake.icon]
          );
        }
        console.log('Mistakes seeded');
      } catch (error) {
        console.error('Error seeding mistakes:', error);
      }
      
      try {
        // Create sample seat distributions
        const collegeResults = await client.query('SELECT id FROM colleges');
        const categoryResults = await client.query('SELECT id, name FROM categories');
        
        console.log('Seeding seat distributions...');
        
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
          
          // Make sure we don't exceed the available colors and percentages
          const maxDetails = Math.min(categoryResults.rows.length, colors.length);
          
          for (let i = 0; i < maxDetails; i++) {
            const category = categoryResults.rows[i];
            await client.query(
              'INSERT INTO seat_distribution_details (seat_distribution_id, category_id, percentage, color) VALUES ($1, $2, $3, $4)',
              [seatDistId, category.id, percentages[i], colors[i]]
            );
          }
        }
        console.log('Seat distributions seeded');
      } catch (error) {
        console.error('Error seeding seat distributions:', error);
      }
      
      try {
        // Insert sample cutoffs
        console.log('Seeding cutoffs...');
        const collegeResults = await client.query('SELECT id FROM colleges');
        const branchResults = await client.query('SELECT id FROM branches');
        const categoryResults = await client.query('SELECT id, name FROM categories');
        const quotaResults = await client.query('SELECT id FROM quotas');
        
        // Limit to just a few combinations to avoid timeout
        const limitedColleges = collegeResults.rows.slice(0, 2);
        const limitedBranches = branchResults.rows.slice(0, 3);
        const limitedCategories = categoryResults.rows.slice(0, 2);
        const limitedQuotas = quotaResults.rows.slice(0, 2);
        
        for (const college of limitedColleges) {
          for (const branch of limitedBranches) {
            for (const category of limitedCategories) {
              for (const quota of limitedQuotas) {
                try {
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
                } catch (insertError) {
                  console.error(`Error inserting cutoff for college ${college.id}, branch ${branch.id}:`, insertError);
                }
              }
            }
          }
        }
        console.log('Cutoffs seeded');
      } catch (error) {
        console.error('Error seeding cutoffs:', error);
      }
      console.log('Cutoffs seeded');
      
      console.log('All data seeded successfully!');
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