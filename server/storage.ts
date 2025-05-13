import {
  users, 
  colleges,
  branches,
  collegeBranches,
  categories,
  quotas,
  cutoffs,
  seatDistributions,
  seatDistributionDetails,
  userPreferences,
  predictions,
  predictionPreferences,
  mistakes,
  type User,
  type InsertUser,
  type College,
  type InsertCollege,
  type Branch,
  type InsertBranch,
  type Category,
  type InsertCategory,
  type Quota,
  type InsertQuota,
  type Cutoff,
  type InsertCutoff,
  type SeatDistribution,
  type InsertSeatDistribution,
  type SeatDistributionDetail,
  type InsertSeatDistributionDetail,
  type Mistake,
  type InsertMistake,
} from "../shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";

interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // College operations
  getColleges(): Promise<College[]>;
  getCollege(id: number): Promise<College | undefined>;
  createCollege(college: InsertCollege): Promise<College>;
  
  // Branch operations
  getBranches(): Promise<Branch[]>;
  getBranch(id: number): Promise<Branch | undefined>;
  createBranch(branch: InsertBranch): Promise<Branch>;
  
  // Category operations
  getCategories(): Promise<Category[]>;
  getCategory(id: number): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  
  // Quota operations
  getQuotas(): Promise<Quota[]>;
  getQuota(id: number): Promise<Quota | undefined>;
  createQuota(quota: InsertQuota): Promise<Quota>;
  
  // Cutoff operations
  getCutoffs(): Promise<Cutoff[]>;
  getCutoff(id: number): Promise<Cutoff | undefined>;
  getCutoffByCollegeBranchCategoryQuota(
    collegeId: number,
    branchId: number,
    categoryId: number, 
    quotaId: number
  ): Promise<Cutoff | undefined>;
  createCutoff(cutoff: InsertCutoff): Promise<Cutoff>;
  
  // Seat distribution operations
  getSeatDistributions(): Promise<SeatDistribution[]>;
  getSeatDistribution(id: number): Promise<SeatDistribution | undefined>;
  getSeatDistributionByCollege(collegeId: number): Promise<SeatDistribution | undefined>;
  createSeatDistribution(seatDistribution: InsertSeatDistribution): Promise<SeatDistribution>;
  
  // Seat distribution detail operations
  getSeatDistributionDetails(seatDistributionId: number): Promise<SeatDistributionDetail[]>;
  createSeatDistributionDetail(detail: InsertSeatDistributionDetail): Promise<SeatDistributionDetail>;
  
  // Mistake operations
  getMistakes(): Promise<Mistake[]>;
  getMistake(id: number): Promise<Mistake | undefined>;
  createMistake(mistake: InsertMistake): Promise<Mistake>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // College operations
  async getColleges(): Promise<College[]> {
    return await db.select().from(colleges);
  }

  async getCollege(id: number): Promise<College | undefined> {
    const [college] = await db.select().from(colleges).where(eq(colleges.id, id));
    return college;
  }

  async createCollege(insertCollege: InsertCollege): Promise<College> {
    const [college] = await db
      .insert(colleges)
      .values(insertCollege)
      .returning();
    return college;
  }

  // Branch operations
  async getBranches(): Promise<Branch[]> {
    return await db.select().from(branches);
  }

  async getBranch(id: number): Promise<Branch | undefined> {
    const [branch] = await db.select().from(branches).where(eq(branches.id, id));
    return branch;
  }

  async createBranch(insertBranch: InsertBranch): Promise<Branch> {
    const [branch] = await db
      .insert(branches)
      .values(insertBranch)
      .returning();
    return branch;
  }

  // Category operations
  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories);
  }

  async getCategory(id: number): Promise<Category | undefined> {
    const [category] = await db.select().from(categories).where(eq(categories.id, id));
    return category;
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const [category] = await db
      .insert(categories)
      .values(insertCategory)
      .returning();
    return category;
  }

  // Quota operations
  async getQuotas(): Promise<Quota[]> {
    return await db.select().from(quotas);
  }

  async getQuota(id: number): Promise<Quota | undefined> {
    const [quota] = await db.select().from(quotas).where(eq(quotas.id, id));
    return quota;
  }

  async createQuota(insertQuota: InsertQuota): Promise<Quota> {
    const [quota] = await db
      .insert(quotas)
      .values(insertQuota)
      .returning();
    return quota;
  }

  // Cutoff operations
  async getCutoffs(): Promise<Cutoff[]> {
    return await db.select().from(cutoffs);
  }

  async getCutoff(id: number): Promise<Cutoff | undefined> {
    const [cutoff] = await db.select().from(cutoffs).where(eq(cutoffs.id, id));
    return cutoff;
  }

  async getCutoffByCollegeBranchCategoryQuota(
    collegeId: number,
    branchId: number,
    categoryId: number,
    quotaId: number
  ): Promise<Cutoff | undefined> {
    const [cutoff] = await db.select().from(cutoffs).where(
      and(
        eq(cutoffs.collegeId, collegeId),
        eq(cutoffs.branchId, branchId),
        eq(cutoffs.categoryId, categoryId),
        eq(cutoffs.quotaId, quotaId)
      )
    );
    return cutoff;
  }

  async createCutoff(insertCutoff: InsertCutoff): Promise<Cutoff> {
    const [cutoff] = await db
      .insert(cutoffs)
      .values(insertCutoff)
      .returning();
    return cutoff;
  }

  // Seat distribution operations
  async getSeatDistributions(): Promise<SeatDistribution[]> {
    return await db.select().from(seatDistributions);
  }

  async getSeatDistribution(id: number): Promise<SeatDistribution | undefined> {
    const [distribution] = await db.select().from(seatDistributions).where(eq(seatDistributions.id, id));
    return distribution;
  }

  async getSeatDistributionByCollege(collegeId: number): Promise<SeatDistribution | undefined> {
    const [distribution] = await db.select().from(seatDistributions).where(eq(seatDistributions.collegeId, collegeId));
    return distribution;
  }

  async createSeatDistribution(insertDistribution: InsertSeatDistribution): Promise<SeatDistribution> {
    const [distribution] = await db
      .insert(seatDistributions)
      .values(insertDistribution)
      .returning();
    return distribution;
  }

  // Seat distribution detail operations
  async getSeatDistributionDetails(seatDistributionId: number): Promise<SeatDistributionDetail[]> {
    return await db.select().from(seatDistributionDetails).where(eq(seatDistributionDetails.seatDistributionId, seatDistributionId));
  }

  async createSeatDistributionDetail(insertDetail: InsertSeatDistributionDetail): Promise<SeatDistributionDetail> {
    const [detail] = await db
      .insert(seatDistributionDetails)
      .values(insertDetail)
      .returning();
    return detail;
  }

  // Mistake operations
  async getMistakes(): Promise<Mistake[]> {
    return await db.select().from(mistakes);
  }

  async getMistake(id: number): Promise<Mistake | undefined> {
    const [mistake] = await db.select().from(mistakes).where(eq(mistakes.id, id));
    return mistake;
  }

  async createMistake(insertMistake: InsertMistake): Promise<Mistake> {
    const [mistake] = await db
      .insert(mistakes)
      .values(insertMistake)
      .returning();
    return mistake;
  }
}

export const storage = new DatabaseStorage();