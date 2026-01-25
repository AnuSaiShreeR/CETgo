
// import express from 'express';
// import { storage } from './storage';
// import { UserPreference } from '../shared/schema';
// import { handleApiRequest } from './apiHandler'; 

// const app = express();
// app.use(express.json()); // For parsing JSON requests

// // API handler function to process different endpoints
// export async function handleApiRequest(
//   endpoint: string, 
//   method: 'GET' | 'POST' | 'PUT' | 'DELETE',
//   data?: any
// ) {
//   try {
//     switch (endpoint) {
//       // User endpoints
//       case '/api/users/login':
//         if (method === 'POST' && data?.email && data?.password) {
//           const user = await storage.getUserByEmail(data.email);
//           if (user && user.password === data.password) {
//             // Never send password to the client
//             const { password, ...userWithoutPassword } = user;
//             return { success: true, data: userWithoutPassword };
//           }
//           return { success: false, error: 'Invalid credentials' };
//         }
//         break;
        
//       case '/api/users/register':
//         if (method === 'POST' && data?.email && data?.username && data?.password) {
//           // Check if user already exists
//           const existingUser = await storage.getUserByEmail(data.email);
//           if (existingUser) {
//             return { success: false, error: 'User with this email already exists' };
//           }
          
//           const user = await storage.createUser({
//             username: data.username,
//             email: data.email,
//             password: data.password,
//           });
          
//           // Never send password to the client
//           const { password, ...userWithoutPassword } = user;
//           return { success: true, data: userWithoutPassword };
//         }
//         break;
        
//       // Category endpoints
//       case '/api/categories':
//         if (method === 'GET') {
//           const categories = await storage.getCategories();
//           return { success: true, data: categories };
//         }
//         break;
        
//       // Quota endpoints
//       case '/api/quotas':
//         if (method === 'GET') {
//           const quotas = await storage.getQuotas();
//           return { success: true, data: quotas };
//         }
//         break;
        
//       // College endpoints
//       case '/api/colleges':
//         if (method === 'GET') {
//           const colleges = await storage.getColleges();
//           return { success: true, data: colleges };
//         }
//         break;
        
//       // Branch endpoints
//       case '/api/branches':
//         if (method === 'GET') {
//           const branches = await storage.getBranches();
//           return { success: true, data: branches };
//         }
//         break;
        
//       // Cutoff endpoints
//       case '/api/cutoffs':
//         if (method === 'GET') {
//           if (data?.collegeId && data?.branchId && data?.categoryId && data?.quotaId) {
//             const cutoff = await storage.getCutoffByCollegeBranchCategoryQuota(
//               data.collegeId,
//               data.branchId,
//               data.categoryId,
//               data.quotaId
//             );
//             return { success: true, data: cutoff };
//           } else {
//             const cutoffs = await storage.getCutoffs();
//             return { success: true, data: cutoffs };
//           }
//         }
//         break;
        
//       // Seat distribution endpoints
//       case '/api/seat-distributions':
//         if (method === 'GET') {
//           if (data?.collegeId) {
//             const seatDistribution = await storage.getSeatDistributionByCollege(data.collegeId);
//             if (seatDistribution) {
//               const details = await storage.getSeatDistributionDetails(seatDistribution.id);
//               return { 
//                 success: true, 
//                 data: { 
//                   ...seatDistribution, 
//                   details 
//                 } 
//               };
//             }
//             return { success: false, error: 'Seat distribution not found' };
//           } else {
//             const seatDistributions = await storage.getSeatDistributions();
//             return { success: true, data: seatDistributions };
//           }
//         }
//         break;
        
//       // Mistakes endpoints
//       case '/api/mistakes':
//         if (method === 'GET') {
//           const mistakes = await storage.getMistakes();
//           return { success: true, data: mistakes };
//         }
//         break;
        
//       // User preferences endpoints
//       case '/api/user-preferences':
//         if (method === 'GET' && data?.userId) {
//           // Get preferences by user ID
//           const preferences = await storage.getUserPreferencesByUserId(data.userId);
//           if (preferences) {
//             return { success: true, data: preferences };
//           }
//           return { success: false, error: 'Preferences not found' };
//         } else if (method === 'POST' && data?.userId) {
//           // Create user preferences
//           const preference = await storage.createUserPreference({
//             userId: data.userId,
//             preferredCategoryId: data.categoryId,
//             preferredQuotaId: data.quotaId,
//             preferredBranchId: data.branchId,
//           });
//           return { success: true, data: preference };
//         }
//         break;
        
//       default:
//         return { success: false, error: 'Endpoint not found' };
//     }
    
//     return { success: false, error: 'Invalid request' };
//   } catch (error) {
//     console.error('API error:', error);
//     return { success: false, error: 'Server error' };
//   }
// }

// // Express route setup for API


// // Healthcheck
// app.get('/api', (_req, res) => {
//   res.send('API is working!');
// });

// // Users
// app.post('/api/users/register', async (req, res) => {
//   const result = await handleApiRequest('/api/users/register', 'POST', req.body);
//   res.status(result.success ? 200 : 400).json(result);
// });

// app.post('/api/users/login', async (req, res) => {
//   const result = await handleApiRequest('/api/users/login', 'POST', req.body);
//   res.status(result.success ? 200 : 400).json(result);
// });

// // Data-fetch endpoints
// app.get('/api/categories', async (_req, res) => {
//   const result = await handleApiRequest('/api/categories', 'GET');
//   res.status(result.success ? 200 : 400).json(result);
// });
// app.get('/api/quotas', async (_req, res) => {
//   const result = await handleApiRequest('/api/quotas', 'GET');
//   res.status(result.success ? 200 : 400).json(result);
// });
// app.get('/api/colleges', async (_req, res) => {
//   const result = await handleApiRequest('/api/colleges', 'GET');
//   res.status(result.success ? 200 : 400).json(result);
// });
// app.get('/api/branches', async (_req, res) => {
//   const result = await handleApiRequest('/api/branches', 'GET');
//   res.status(result.success ? 200 : 400).json(result);
// });
// app.get('/api/cutoffs', async (req, res) => {
//   // pass query params as `data`
//   const result = await handleApiRequest('/api/cutoffs', 'GET', req.query);
//   res.status(result.success ? 200 : 400).json(result);
// });
// app.get('/api/seat-distributions', async (req, res) => {
//   const result = await handleApiRequest('/api/seat-distributions', 'GET', req.query);
//   res.status(result.success ? 200 : 400).json(result);
// });
// app.get('/api/mistakes', async (_req, res) => {
//   const result = await handleApiRequest('/api/mistakes', 'GET');
//   res.status(result.success ? 200 : 400).json(result);
// });

// // User preferences
// app.get('/api/user-preferences', async (req, res) => {
//   const result = await handleApiRequest('/api/user-preferences', 'GET', req.query);
//   res.status(result.success ? 200 : 400).json(result);
// });
// app.post('/api/user-preferences', async (req, res) => {
//   const result = await handleApiRequest('/api/user-preferences', 'POST', req.body);
//   res.status(result.success ? 200 : 400).json(result);
// });




// const PORT = 3001;
// app.listen(PORT, '192.168.31.64', () => {
//   console.log(`Server running on http://192.168.31.64:${PORT}`);
// });

// server/api.ts
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import { storage } from './storage';
import { UserPreference } from '../shared/schema';
// note: keep this import if you have an external apiHandler elsewhere in your project
// import { handleApiRequest } from './apiHandler';

const app = express();
app.use(express.json()); // For parsing JSON requests

const USE_MOCK = process.env.USE_MOCK === 'true';

// --- Simple in-memory mock users (only used when USE_MOCK = true) ---
type MockUser = {
  id: number | string;
  username?: string;
  email: string;
  password: string;
};

const mockUsers: MockUser[] = [
  // demo seed user (you can change password)
  { id: 1, username: 'Demo User', email: 'anu@example.com', password: 'Blablabla' }
];

// helper used only in mock mode
function findMockUserByEmail(email?: string) {
  if (!email) return null;
  return mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
}
function createMockUser(payload: { username: string; email: string; password: string }) {
  const id = mockUsers.length + 1;
  const user = { id, ...payload };
  mockUsers.push(user);
  return user;
}

// --- Main API handler (keeps your existing endpoints intact) ---
export async function handleApiRequest(
  endpoint: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  data?: any
) {
  try {
    switch (endpoint) {
      // User endpoints
      case '/api/users/login':
        if (method === 'POST') {
          const email = (data?.email || '').toString().trim();
          const password = (data?.password || '').toString().trim();

          if (!email || !password) {
            return { success: false, error: 'Email and password are required' };
          }

          // MOCK fallback
          if (USE_MOCK) {
            const mUser = findMockUserByEmail(email);
            if (mUser && mUser.password === password) {
              const { password: _, ...userWithoutPassword } = mUser as any;
              return { success: true, data: userWithoutPassword };
            }
            return { success: false, error: 'Invalid credentials' };
          }

          // Real flow using storage (unchanged)
          const user = await storage.getUserByEmail(email);
          if (user && (user as any).password === password) {
            const { password: _, ...userWithoutPassword } = user as any;
            return { success: true, data: userWithoutPassword };
          }
          return { success: false, error: 'Invalid credentials' };
        }
        break;

      case '/api/users/register':
        if (method === 'POST') {
          const email = (data?.email || '').toString().trim();
          const username = (data?.username || '').toString().trim();
          const password = (data?.password || '').toString().trim();

          if (!email || !username || !password) {
            return { success: false, error: 'Username, email and password are required' };
          }

          // MOCK fallback
          if (USE_MOCK) {
            const existing = findMockUserByEmail(email);
            if (existing) {
              return { success: false, error: 'User with this email already exists' };
            }
            const created = createMockUser({ username, email, password });
            const { password: _, ...userWithoutPassword } = created as any;
            return { success: true, data: userWithoutPassword };
          }

          // Real flow using storage (unchanged)
          const existingUser = await storage.getUserByEmail(email);
          if (existingUser) {
            return { success: false, error: 'User with this email already exists' };
          }

          const user = await storage.createUser({
            username,
            email,
            password,
          });

          const { password: _, ...userWithoutPassword } = user as any;
          return { success: true, data: userWithoutPassword };
        }
        break;

      // Category endpoints
      case '/api/categories':
        if (method === 'GET') {
          const categories = await storage.getCategories();
          return { success: true, data: categories };
        }
        break;

      // Quota endpoints
      case '/api/quotas':
        if (method === 'GET') {
          const quotas = await storage.getQuotas();
          return { success: true, data: quotas };
        }
        break;

      // College endpoints
      case '/api/colleges':
        if (method === 'GET') {
          const colleges = await storage.getColleges();
          return { success: true, data: colleges };
        }
        break;

      // Branch endpoints
      case '/api/branches':
        if (method === 'GET') {
          const branches = await storage.getBranches();
          return { success: true, data: branches };
        }
        break;

      // Cutoff endpoints
      case '/api/cutoffs':
        if (method === 'GET') {
          if (data?.collegeId && data?.branchId && data?.categoryId && data?.quotaId) {
            const cutoff = await storage.getCutoffByCollegeBranchCategoryQuota(
              data.collegeId,
              data.branchId,
              data.categoryId,
              data.quotaId
            );
            return { success: true, data: cutoff };
          } else {
            const cutoffs = await storage.getCutoffs();
            return { success: true, data: cutoffs };
          }
        }
        break;

      // Seat distribution endpoints
      case '/api/seat-distributions':
        if (method === 'GET') {
          if (data?.collegeId) {
            const seatDistribution = await storage.getSeatDistributionByCollege(data.collegeId);
            if (seatDistribution) {
              const details = await storage.getSeatDistributionDetails(seatDistribution.id);
              return {
                success: true,
                data: {
                  ...seatDistribution,
                  details
                }
              };
            }
            return { success: false, error: 'Seat distribution not found' };
          } else {
            const seatDistributions = await storage.getSeatDistributions();
            return { success: true, data: seatDistributions };
          }
        }
        break;

      // Mistakes endpoints
      case '/api/mistakes':
        if (method === 'GET') {
          const mistakes = await storage.getMistakes();
          return { success: true, data: mistakes };
        }
        break;

      // User preferences endpoints
      case '/api/user-preferences':
        if (method === 'GET' && data?.userId) {
          const preferences = await (storage as any).getUserPreferencesByUserId?.(data.userId);
          if (preferences) {
            return { success: true, data: preferences };
          }
          return { success: false, error: 'Preferences not found' };
        } else if (method === 'POST' && data?.userId) {
          const preference = await (storage as any).createUserPreference?.({
            userId: data.userId,
            preferredCategoryId: data.categoryId,
            preferredQuotaId: data.quotaId,
            preferredBranchId: data.branchId,
          });
          return { success: true, data: preference };
        }
        break;

      default:
        return { success: false, error: 'Endpoint not found' };
    }

    return { success: false, error: 'Invalid request' };
  } catch (error: any) {
    console.error('API error:', error?.message ?? error, error);
    return { success: false, error: 'Server error' };
  }
}

// Express route setup for API

// Healthcheck
app.get('/api', (_req, res) => {
  res.send('API is working!');
});

// Users
app.post('/api/users/register', async (req, res) => {
  const result = await handleApiRequest('/api/users/register', 'POST', req.body);
  res.status(result.success ? 200 : 400).json(result);
});

app.post('/api/users/login', async (req, res) => {
  const result = await handleApiRequest('/api/users/login', 'POST', req.body);
  res.status(result.success ? 200 : 400).json(result);
});

// Data-fetch endpoints
app.get('/api/categories', async (_req, res) => {
  const result = await handleApiRequest('/api/categories', 'GET');
  res.status(result.success ? 200 : 400).json(result);
});
app.get('/api/quotas', async (_req, res) => {
  const result = await handleApiRequest('/api/quotas', 'GET');
  res.status(result.success ? 200 : 400).json(result);
});
app.get('/api/colleges', async (_req, res) => {
  const result = await handleApiRequest('/api/colleges', 'GET');
  res.status(result.success ? 200 : 400).json(result);
});
app.get('/api/branches', async (_req, res) => {
  const result = await handleApiRequest('/api/branches', 'GET');
  res.status(result.success ? 200 : 400).json(result);
});
app.get('/api/cutoffs', async (req, res) => {
  // pass query params as `data`
  const result = await handleApiRequest('/api/cutoffs', 'GET', req.query);
  res.status(result.success ? 200 : 400).json(result);
});
app.get('/api/seat-distributions', async (req, res) => {
  const result = await handleApiRequest('/api/seat-distributions', 'GET', req.query);
  res.status(result.success ? 200 : 400).json(result);
});
app.get('/api/mistakes', async (_req, res) => {
  const result = await handleApiRequest('/api/mistakes', 'GET');
  res.status(result.success ? 200 : 400).json(result);
});

// User preferences
app.get('/api/user-preferences', async (req, res) => {
  const result = await handleApiRequest('/api/user-preferences', 'GET', req.query);
  res.status(result.success ? 200 : 400).json(result);
});
app.post('/api/user-preferences', async (req, res) => {
  const result = await handleApiRequest('/api/user-preferences', 'POST', req.body);
  res.status(result.success ? 200 : 400).json(result);
});

// Use env PORT/HOST or sensible defaults
const PORT = Number(process.env.PORT) || 3001;
const HOST = process.env.HOST || '0.0.0.0';

app.listen(PORT, HOST, () => {
  console.log(`Server running on http://${HOST === '0.0.0.0' ? 'localhost' : HOST}:${PORT}`);
});
