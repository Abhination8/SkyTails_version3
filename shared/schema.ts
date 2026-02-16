import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(), // Mock password for prototype
  name: text("name"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const pets = pgTable("pets", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(), // Foreign key to users
  name: text("name").notNull(),
  type: text("type").notNull(), // 'dog', 'cat', 'other'
  age: integer("age").notNull(),
  concern: text("concern"), // 'unexpected_bills', 'long_term_health', 'emergency_savings'
  breed: text("breed"),
  avatarUrl: text("avatar_url"),
  healthNotes: text("health_notes"),
});

export const carePlans = pgTable("care_plans", {
  id: serial("id").primaryKey(),
  petId: integer("pet_id").notNull(),
  contributionAmount: integer("contribution_amount").notNull(), // 5, 10, 15
  investmentStrategy: text("investment_strategy").default('balanced'), // 'conservative', 'balanced', 'growth'
  currentValue: integer("current_value").default(0),
  readinessScore: integer("readiness_score").default(0),
});

// Zod Schemas
export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  password: true,
  name: true,
});

export const insertPetSchema = createInsertSchema(pets).omit({ 
  id: true, 
  userId: true // handled by session/context in backend or mock
});

export const insertCarePlanSchema = createInsertSchema(carePlans).omit({
  id: true,
  currentValue: true,
  readinessScore: true
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Pet = typeof pets.$inferSelect;
export type InsertPet = z.infer<typeof insertPetSchema>;
export type CarePlan = typeof carePlans.$inferSelect;
export type InsertCarePlan = z.infer<typeof insertCarePlanSchema>;
