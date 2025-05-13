import { storage } from '../server/storage';

// Categories API
export const getCategories = async () => {
  try {
    const categories = await storage.getCategories();
    return categories;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

// Quotas API
export const getQuotas = async () => {
  try {
    const quotas = await storage.getQuotas();
    return quotas;
  } catch (error) {
    console.error('Error fetching quotas:', error);
    throw error;
  }
};

// Colleges API
export const getColleges = async () => {
  try {
    const colleges = await storage.getColleges();
    return colleges;
  } catch (error) {
    console.error('Error fetching colleges:', error);
    throw error;
  }
};

// Branches API
export const getBranches = async () => {
  try {
    const branches = await storage.getBranches();
    return branches;
  } catch (error) {
    console.error('Error fetching branches:', error);
    throw error;
  }
};

// Cutoffs API
export const getCutoffs = async () => {
  try {
    const cutoffs = await storage.getCutoffs();
    return cutoffs;
  } catch (error) {
    console.error('Error fetching cutoffs:', error);
    throw error;
  }
};

// Get cutoff by college, branch, category, and quota
export const getCutoffByCollegeBranchCategoryQuota = async (
  collegeId: number,
  branchId: number,
  categoryId: number,
  quotaId: number
) => {
  try {
    const cutoff = await storage.getCutoffByCollegeBranchCategoryQuota(
      collegeId,
      branchId,
      categoryId,
      quotaId
    );
    return cutoff;
  } catch (error) {
    console.error('Error fetching specific cutoff:', error);
    throw error;
  }
};

// Seat Distributions API
export const getSeatDistributions = async () => {
  try {
    const seatDistributions = await storage.getSeatDistributions();
    return seatDistributions;
  } catch (error) {
    console.error('Error fetching seat distributions:', error);
    throw error;
  }
};

// Get seat distribution by college
export const getSeatDistributionByCollege = async (collegeId: number) => {
  try {
    const seatDistribution = await storage.getSeatDistributionByCollege(collegeId);
    return seatDistribution;
  } catch (error) {
    console.error(`Error fetching seat distribution for college ${collegeId}:`, error);
    throw error;
  }
};

// Get seat distribution details
export const getSeatDistributionDetails = async (seatDistributionId: number) => {
  try {
    const details = await storage.getSeatDistributionDetails(seatDistributionId);
    return details;
  } catch (error) {
    console.error(`Error fetching seat distribution details for id ${seatDistributionId}:`, error);
    throw error;
  }
};

// Mistakes API
export const getMistakes = async () => {
  try {
    const mistakes = await storage.getMistakes();
    return mistakes;
  } catch (error) {
    console.error('Error fetching mistakes:', error);
    throw error;
  }
};

// User API
export const getUserByEmail = async (email: string) => {
  try {
    const user = await storage.getUserByEmail(email);
    return user;
  } catch (error) {
    console.error(`Error fetching user with email ${email}:`, error);
    throw error;
  }
};

export const createUser = async (username: string, email: string, password: string) => {
  try {
    const user = await storage.createUser({
      username,
      email,
      password,
    });
    return user;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};