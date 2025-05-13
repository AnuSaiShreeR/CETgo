import { storage } from './storage';
import { UserPreference } from '../shared/schema';

// API handler function to process different endpoints
export async function handleApiRequest(
  endpoint: string, 
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  data?: any
) {
  try {
    switch (endpoint) {
      // User endpoints
      case '/api/users/login':
        if (method === 'POST' && data?.email && data?.password) {
          const user = await storage.getUserByEmail(data.email);
          if (user && user.password === data.password) {
            // Never send password to the client
            const { password, ...userWithoutPassword } = user;
            return { success: true, data: userWithoutPassword };
          }
          return { success: false, error: 'Invalid credentials' };
        }
        break;
        
      case '/api/users/register':
        if (method === 'POST' && data?.email && data?.username && data?.password) {
          // Check if user already exists
          const existingUser = await storage.getUserByEmail(data.email);
          if (existingUser) {
            return { success: false, error: 'User with this email already exists' };
          }
          
          const user = await storage.createUser({
            username: data.username,
            email: data.email,
            password: data.password,
          });
          
          // Never send password to the client
          const { password, ...userWithoutPassword } = user;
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
          // This would need to be implemented in the storage class
          // const preferences = await storage.getUserPreferencesByUserId(data.userId);
          // return { success: true, data: preferences };
          return { success: false, error: 'Not implemented yet' };
        } else if (method === 'POST' && data?.userId) {
          // This would need to be implemented in the storage class
          // const preference = await storage.createUserPreference({
          //   userId: data.userId,
          //   preferredCategoryId: data.categoryId,
          //   preferredQuotaId: data.quotaId,
          //   preferredBranchId: data.branchId,
          // });
          // return { success: true, data: preference };
          return { success: false, error: 'Not implemented yet' };
        }
        break;
        
      default:
        return { success: false, error: 'Endpoint not found' };
    }
    
    return { success: false, error: 'Invalid request' };
  } catch (error) {
    console.error('API error:', error);
    return { success: false, error: 'Server error' };
  }
}