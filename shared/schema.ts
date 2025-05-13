import { pgTable, text, integer, serial, timestamp, boolean, unique } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Users table
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  username: text('username').notNull(),
  email: text('email').notNull(),
  password: text('password').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
}, (table) => {
  return {
    uniqueEmail: unique('unique_email').on(table.email),
    uniqueUsername: unique('unique_username').on(table.username),
  };
});

// Define user relations
export const usersRelations = relations(users, ({ many }) => ({
  preferences: many(userPreferences),
  predictions: many(predictions),
}));

// Colleges table
export const colleges = pgTable('colleges', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  code: text('code').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Define college relations
export const collegesRelations = relations(colleges, ({ many }) => ({
  branches: many(collegeBranches),
  cutoffs: many(cutoffs),
  seatDistributions: many(seatDistributions),
}));

// Branches table
export const branches = pgTable('branches', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  code: text('code').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Define branch relations
export const branchesRelations = relations(branches, ({ many }) => ({
  collegeBranches: many(collegeBranches),
}));

// College branches join table
export const collegeBranches = pgTable('college_branches', {
  id: serial('id').primaryKey(),
  collegeId: integer('college_id').notNull().references(() => colleges.id),
  branchId: integer('branch_id').notNull().references(() => branches.id),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Define college branches relations
export const collegeBranchesRelations = relations(collegeBranches, ({ one }) => ({
  college: one(colleges, {
    fields: [collegeBranches.collegeId],
    references: [colleges.id],
  }),
  branch: one(branches, {
    fields: [collegeBranches.branchId],
    references: [branches.id],
  }),
}));

// Categories table
export const categories = pgTable('categories', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Define category relations
export const categoriesRelations = relations(categories, ({ many }) => ({
  cutoffs: many(cutoffs),
  seatDistributions: many(seatDistributionDetails),
}));

// Quotas table
export const quotas = pgTable('quotas', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Define quota relations
export const quotasRelations = relations(quotas, ({ many }) => ({
  cutoffs: many(cutoffs),
}));

// Cutoffs table
export const cutoffs = pgTable('cutoffs', {
  id: serial('id').primaryKey(),
  collegeId: integer('college_id').notNull().references(() => colleges.id),
  branchId: integer('branch_id').notNull().references(() => branches.id),
  categoryId: integer('category_id').notNull().references(() => categories.id),
  quotaId: integer('quota_id').notNull().references(() => quotas.id),
  year: integer('year').notNull(),
  cutoffRank: integer('cutoff_rank').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Define cutoffs relations
export const cutoffsRelations = relations(cutoffs, ({ one }) => ({
  college: one(colleges, {
    fields: [cutoffs.collegeId],
    references: [colleges.id],
  }),
  branch: one(branches, {
    fields: [cutoffs.branchId],
    references: [branches.id],
  }),
  category: one(categories, {
    fields: [cutoffs.categoryId],
    references: [categories.id],
  }),
  quota: one(quotas, {
    fields: [cutoffs.quotaId],
    references: [quotas.id],
  }),
}));

// Seat distributions table
export const seatDistributions = pgTable('seat_distributions', {
  id: serial('id').primaryKey(),
  collegeId: integer('college_id').notNull().references(() => colleges.id),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Define seat distributions relations
export const seatDistributionsRelations = relations(seatDistributions, ({ one, many }) => ({
  college: one(colleges, {
    fields: [seatDistributions.collegeId],
    references: [colleges.id],
  }),
  details: many(seatDistributionDetails),
}));

// Seat distribution details table
export const seatDistributionDetails = pgTable('seat_distribution_details', {
  id: serial('id').primaryKey(),
  seatDistributionId: integer('seat_distribution_id').notNull().references(() => seatDistributions.id),
  categoryId: integer('category_id').notNull().references(() => categories.id),
  percentage: integer('percentage').notNull(),
  color: text('color').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Define seat distribution details relations
export const seatDistributionDetailsRelations = relations(seatDistributionDetails, ({ one }) => ({
  seatDistribution: one(seatDistributions, {
    fields: [seatDistributionDetails.seatDistributionId],
    references: [seatDistributions.id],
  }),
  category: one(categories, {
    fields: [seatDistributionDetails.categoryId],
    references: [categories.id],
  }),
}));

// User preferences table
export const userPreferences = pgTable('user_preferences', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  preferredCategoryId: integer('preferred_category_id').references(() => categories.id),
  preferredQuotaId: integer('preferred_quota_id').references(() => quotas.id),
  preferredBranchId: integer('preferred_branch_id').references(() => branches.id),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Define user preferences relations
export const userPreferencesRelations = relations(userPreferences, ({ one }) => ({
  user: one(users, {
    fields: [userPreferences.userId],
    references: [users.id],
  }),
  category: one(categories, {
    fields: [userPreferences.preferredCategoryId],
    references: [categories.id],
  }),
  quota: one(quotas, {
    fields: [userPreferences.preferredQuotaId],
    references: [quotas.id],
  }),
  branch: one(branches, {
    fields: [userPreferences.preferredBranchId],
    references: [branches.id],
  }),
}));

// Predictions table
export const predictions = pgTable('predictions', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  rank: integer('rank').notNull(),
  categoryId: integer('category_id').notNull().references(() => categories.id),
  quotaId: integer('quota_id').notNull().references(() => quotas.id),
  result: text('result'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Define predictions relations
export const predictionsRelations = relations(predictions, ({ one }) => ({
  user: one(users, {
    fields: [predictions.userId],
    references: [users.id],
  }),
  category: one(categories, {
    fields: [predictions.categoryId],
    references: [categories.id],
  }),
  quota: one(quotas, {
    fields: [predictions.quotaId],
    references: [quotas.id],
  }),
}));

// Prediction preferences table
export const predictionPreferences = pgTable('prediction_preferences', {
  id: serial('id').primaryKey(),
  predictionId: integer('prediction_id').notNull().references(() => predictions.id),
  collegeId: integer('college_id').notNull().references(() => colleges.id),
  branchId: integer('branch_id').notNull().references(() => branches.id),
  order: integer('order').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Define prediction preferences relations
export const predictionPreferencesRelations = relations(predictionPreferences, ({ one }) => ({
  prediction: one(predictions, {
    fields: [predictionPreferences.predictionId],
    references: [predictions.id],
  }),
  college: one(colleges, {
    fields: [predictionPreferences.collegeId],
    references: [colleges.id],
  }),
  branch: one(branches, {
    fields: [predictionPreferences.branchId],
    references: [branches.id],
  }),
}));

// Mistakes table
export const mistakes = pgTable('mistakes', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  icon: text('icon').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Types for TypeScript
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export type College = typeof colleges.$inferSelect;
export type InsertCollege = typeof colleges.$inferInsert;

export type Branch = typeof branches.$inferSelect;
export type InsertBranch = typeof branches.$inferInsert;

export type CollegeBranch = typeof collegeBranches.$inferSelect;
export type InsertCollegeBranch = typeof collegeBranches.$inferInsert;

export type Category = typeof categories.$inferSelect;
export type InsertCategory = typeof categories.$inferInsert;

export type Quota = typeof quotas.$inferSelect;
export type InsertQuota = typeof quotas.$inferInsert;

export type Cutoff = typeof cutoffs.$inferSelect;
export type InsertCutoff = typeof cutoffs.$inferInsert;

export type SeatDistribution = typeof seatDistributions.$inferSelect;
export type InsertSeatDistribution = typeof seatDistributions.$inferInsert;

export type SeatDistributionDetail = typeof seatDistributionDetails.$inferSelect;
export type InsertSeatDistributionDetail = typeof seatDistributionDetails.$inferInsert;

export type UserPreference = typeof userPreferences.$inferSelect;
export type InsertUserPreference = typeof userPreferences.$inferInsert;

export type Prediction = typeof predictions.$inferSelect;
export type InsertPrediction = typeof predictions.$inferInsert;

export type PredictionPreference = typeof predictionPreferences.$inferSelect;
export type InsertPredictionPreference = typeof predictionPreferences.$inferInsert;

export type Mistake = typeof mistakes.$inferSelect;
export type InsertMistake = typeof mistakes.$inferInsert;