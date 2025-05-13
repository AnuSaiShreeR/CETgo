const { db } = require('./db');
const { eq, and } = require('drizzle-orm');

// Import tables from schema
const schema = require('../shared/schema.js');
const {
  users,
  colleges,
  branches,
  collegeBranches,
  categories,
  quotas,
  cutoffs,
  seatDistributions,
  seatDistributionDetails,
  mistakes,
} = schema;

class DatabaseStorage {
  // User operations
  async getUser(id) {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username) {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async getUserByEmail(email) {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser) {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // College operations
  async getColleges() {
    return await db.select().from(colleges);
  }

  async getCollege(id) {
    const [college] = await db.select().from(colleges).where(eq(colleges.id, id));
    return college;
  }

  async createCollege(insertCollege) {
    const [college] = await db
      .insert(colleges)
      .values(insertCollege)
      .returning();
    return college;
  }

  // Branch operations
  async getBranches() {
    return await db.select().from(branches);
  }

  async getBranch(id) {
    const [branch] = await db.select().from(branches).where(eq(branches.id, id));
    return branch;
  }

  async createBranch(insertBranch) {
    const [branch] = await db
      .insert(branches)
      .values(insertBranch)
      .returning();
    return branch;
  }

  // Category operations
  async getCategories() {
    return await db.select().from(categories);
  }

  async getCategory(id) {
    const [category] = await db.select().from(categories).where(eq(categories.id, id));
    return category;
  }

  async createCategory(insertCategory) {
    const [category] = await db
      .insert(categories)
      .values(insertCategory)
      .returning();
    return category;
  }

  // Quota operations
  async getQuotas() {
    return await db.select().from(quotas);
  }

  async getQuota(id) {
    const [quota] = await db.select().from(quotas).where(eq(quotas.id, id));
    return quota;
  }

  async createQuota(insertQuota) {
    const [quota] = await db
      .insert(quotas)
      .values(insertQuota)
      .returning();
    return quota;
  }

  // Cutoff operations
  async getCutoffs() {
    return await db.select().from(cutoffs);
  }

  async getCutoff(id) {
    const [cutoff] = await db.select().from(cutoffs).where(eq(cutoffs.id, id));
    return cutoff;
  }

  async getCutoffByCollegeBranchCategoryQuota(
    collegeId,
    branchId,
    categoryId,
    quotaId
  ) {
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

  async createCutoff(insertCutoff) {
    const [cutoff] = await db
      .insert(cutoffs)
      .values(insertCutoff)
      .returning();
    return cutoff;
  }

  // Seat distribution operations
  async getSeatDistributions() {
    return await db.select().from(seatDistributions);
  }

  async getSeatDistribution(id) {
    const [distribution] = await db.select().from(seatDistributions).where(eq(seatDistributions.id, id));
    return distribution;
  }

  async getSeatDistributionByCollege(collegeId) {
    const [distribution] = await db.select().from(seatDistributions).where(eq(seatDistributions.collegeId, collegeId));
    return distribution;
  }

  async createSeatDistribution(insertDistribution) {
    const [distribution] = await db
      .insert(seatDistributions)
      .values(insertDistribution)
      .returning();
    return distribution;
  }

  // Seat distribution detail operations
  async getSeatDistributionDetails(seatDistributionId) {
    return await db.select().from(seatDistributionDetails).where(eq(seatDistributionDetails.seatDistributionId, seatDistributionId));
  }

  async createSeatDistributionDetail(insertDetail) {
    const [detail] = await db
      .insert(seatDistributionDetails)
      .values(insertDetail)
      .returning();
    return detail;
  }

  // Mistake operations
  async getMistakes() {
    return await db.select().from(mistakes);
  }

  async getMistake(id) {
    const [mistake] = await db.select().from(mistakes).where(eq(mistakes.id, id));
    return mistake;
  }

  async createMistake(insertMistake) {
    const [mistake] = await db
      .insert(mistakes)
      .values(insertMistake)
      .returning();
    return mistake;
  }
}

const storage = new DatabaseStorage();

module.exports = { DatabaseStorage, storage };