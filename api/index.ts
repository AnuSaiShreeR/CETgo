import Constants from 'expo-constants';

const host =
  Constants.expoConfig?.hostUri?.split(':').shift() || 'localhost';

const API_URL = `http://${host}:3001/api`;

// API helper function
async function fetchApi(endpoint: string, options: RequestInit = {}) {
  console.log(`➡️ Request: POST ${API_URL}${endpoint}`, 'body:', options.body);
  
  try {
    const response = await fetch(`${API_URL}${endpoint}`, options);
    console.log(`⬅️ Response status:`, response.status);
    const text = await response.text();
    console.log(`⬅️ Raw response text:`, text);

    // Parse the JSON from the text
    const data = JSON.parse(text);

if (!response.ok || !data.success) {
  console.error('❌ API responded with failure:', data);
  throw new Error(data.error || 'An error occurred');
}

    return data.data;
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error);
    throw error;
  }
}

// Categories API
export const getCategories = async () => {
  return fetchApi('/categories');
};

// Quotas API
export const getQuotas = async () => {
  return fetchApi('/quotas');
};

// Colleges API
export const getColleges = async () => {
  return fetchApi('/colleges');
};

// Branches API
export const getBranches = async () => {
  return fetchApi('/branches');
};

// Cutoffs API
export const getCutoffs = async () => {
  return fetchApi('/cutoffs');
};

// Get cutoff by college, branch, category, and quota
export const getCutoffByCollegeBranchCategoryQuota = async (
  collegeId: number,
  branchId: number,
  categoryId: number,
  quotaId: number
) => {
  const queryParams = new URLSearchParams({
    collegeId: collegeId.toString(),
    branchId: branchId.toString(),
    categoryId: categoryId.toString(),
    quotaId: quotaId.toString()
  });
  
  return fetchApi(`/cutoffs?${queryParams}`);
};

// Seat Distributions API
export const getSeatDistributions = async () => {
  return fetchApi('/seat-distributions');
};

// Get seat distribution by college
export const getSeatDistributionByCollege = async (collegeId: number) => {
  return fetchApi(`/seat-distributions?collegeId=${collegeId}`);
};

// Mistakes API
export const getMistakes = async () => {
  return fetchApi('/mistakes');
};

// User API
export const getUserByEmail = async (email: string) => {
  // This endpoint doesn't exist directly in our API, using login instead
  try {
    // For internal use only, not a proper login
    const response = await fetch(`${API_URL}/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password: 'temp_check_only' }),
    });
    
    const data = await response.json();
    // If success, we found the user
    return data.success ? data.data : null;
  } catch (error) {
    console.error(`Error checking user with email ${email}:`, error);
    return null;
  }
};

export const login = async (email: string, password: string) => {
  console.log('🌐 [api.login] called with:', email, password);
  return fetchApi('/users/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });
};


export const createUser = async (username: string, email: string, password: string) => {
  return fetchApi('/users/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, email, password }),
  });
};
