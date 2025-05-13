const { pgTable, text, integer, serial, timestamp, boolean, unique } = require('drizzle-orm/pg-core');
const { relations } = require('drizzle-orm');

// Define the tables first without relations
const users = pgTable('users', {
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

const colleges = pgTable('colleges', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  code: text('code').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

const branches = pgTable('branches', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  code: text('code').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

const collegeBranches = pgTable('college_branches', {
  id: serial('id').primaryKey(),
  collegeId: integer('college_id').notNull().references(() => colleges.id),
  branchId: integer('branch_id').notNull().references(() => branches.id),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

const categories = pgTable('categories', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

const quotas = pgTable('quotas', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

const cutoffs = pgTable('cutoffs', {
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

const seatDistributions = pgTable('seat_distributions', {
  id: serial('id').primaryKey(),
  collegeId: integer('college_id').notNull().references(() => colleges.id),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

const seatDistributionDetails = pgTable('seat_distribution_details', {
  id: serial('id').primaryKey(),
  seatDistributionId: integer('seat_distribution_id').notNull().references(() => seatDistributions.id),
  categoryId: integer('category_id').notNull().references(() => categories.id),
  percentage: integer('percentage').notNull(),
  color: text('color').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

const userPreferences = pgTable('user_preferences', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  preferredCategoryId: integer('preferred_category_id').references(() => categories.id),
  preferredQuotaId: integer('preferred_quota_id').references(() => quotas.id),
  preferredBranchId: integer('preferred_branch_id').references(() => branches.id),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

const predictions = pgTable('predictions', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  rank: integer('rank').notNull(),
  categoryId: integer('category_id').notNull().references(() => categories.id),
  quotaId: integer('quota_id').notNull().references(() => quotas.id),
  result: text('result'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

const predictionPreferences = pgTable('prediction_preferences', {
  id: serial('id').primaryKey(),
  predictionId: integer('prediction_id').notNull().references(() => predictions.id),
  collegeId: integer('college_id').notNull().references(() => colleges.id),
  branchId: integer('branch_id').notNull().references(() => branches.id),
  order: integer('order').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

const mistakes = pgTable('mistakes', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  icon: text('icon').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Now define relations
const usersRelations = relations(users, ({ many }) => ({
  preferences: many(userPreferences),
  predictions: many(predictions),
}));

const collegesRelations = relations(colleges, ({ many }) => ({
  branches: many(collegeBranches),
  cutoffs: many(cutoffs),
  seatDistributions: many(seatDistributions),
}));

const branchesRelations = relations(branches, ({ many }) => ({
  collegeBranches: many(collegeBranches),
}));

const collegeBranchesRelations = relations(collegeBranches, ({ one }) => ({
  college: one(colleges, {
    fields: [collegeBranches.collegeId],
    references: [colleges.id],
  }),
  branch: one(branches, {
    fields: [collegeBranches.branchId],
    references: [branches.id],
  }),
}));

const categoriesRelations = relations(categories, ({ many }) => ({
  cutoffs: many(cutoffs),
  seatDistributions: many(seatDistributionDetails),
}));

const quotasRelations = relations(quotas, ({ many }) => ({
  cutoffs: many(cutoffs),
}));

const cutoffsRelations = relations(cutoffs, ({ one }) => ({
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

const seatDistributionsRelations = relations(seatDistributions, ({ one, many }) => ({
  college: one(colleges, {
    fields: [seatDistributions.collegeId],
    references: [colleges.id],
  }),
  details: many(seatDistributionDetails),
}));

const seatDistributionDetailsRelations = relations(seatDistributionDetails, ({ one }) => ({
  seatDistribution: one(seatDistributions, {
    fields: [seatDistributionDetails.seatDistributionId],
    references: [seatDistributions.id],
  }),
  category: one(categories, {
    fields: [seatDistributionDetails.categoryId],
    references: [categories.id],
  }),
}));

const userPreferencesRelations = relations(userPreferences, ({ one }) => ({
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

const predictionsRelations = relations(predictions, ({ one, many }) => ({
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
  preferences: many(predictionPreferences),
}));

const predictionPreferencesRelations = relations(predictionPreferences, ({ one }) => ({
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

module.exports = {
  users,
  usersRelations,
  colleges,
  collegesRelations,
  branches,
  branchesRelations,
  collegeBranches,
  collegeBranchesRelations,
  categories,
  categoriesRelations,
  quotas,
  quotasRelations,
  cutoffs,
  cutoffsRelations,
  seatDistributions,
  seatDistributionsRelations,
  seatDistributionDetails,
  seatDistributionDetailsRelations,
  userPreferences,
  userPreferencesRelations,
  predictions,
  predictionsRelations,
  predictionPreferences,
  predictionPreferencesRelations,
  mistakes
};