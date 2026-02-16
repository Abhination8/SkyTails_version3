import { db } from "./db";
import {
  users, pets, carePlans,
  type User, type InsertUser,
  type Pet, type InsertPet,
  type CarePlan, type InsertCarePlan
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Pets
  createPet(pet: InsertPet & { userId: number }): Promise<Pet>;
  getPetsByUserId(userId: number): Promise<Pet[]>;
  getPet(id: number): Promise<Pet | undefined>;
  updatePet(id: number, pet: Partial<InsertPet>): Promise<Pet>;
  
  // Care Plans
  createCarePlan(plan: InsertCarePlan): Promise<CarePlan>;
  getCarePlanByPetId(petId: number): Promise<CarePlan | undefined>;
  updateCarePlan(id: number, plan: Partial<InsertCarePlan>): Promise<CarePlan>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async createPet(pet: InsertPet & { userId: number }): Promise<Pet> {
    const [newPet] = await db.insert(pets).values(pet).returning();
    return newPet;
  }

  async getPetsByUserId(userId: number): Promise<Pet[]> {
    return await db.select().from(pets).where(eq(pets.userId, userId));
  }

  async getPet(id: number): Promise<Pet | undefined> {
    const [pet] = await db.select().from(pets).where(eq(pets.id, id));
    return pet;
  }

  async updatePet(id: number, updates: Partial<InsertPet>): Promise<Pet> {
    const [updatedPet] = await db.update(pets).set(updates).where(eq(pets.id, id)).returning();
    return updatedPet;
  }

  async createCarePlan(plan: InsertCarePlan): Promise<CarePlan> {
    const [newPlan] = await db.insert(carePlans).values(plan).returning();
    return newPlan;
  }

  async getCarePlanByPetId(petId: number): Promise<CarePlan | undefined> {
    const [plan] = await db.select().from(carePlans).where(eq(carePlans.petId, petId));
    return plan;
  }

  async updateCarePlan(id: number, updates: Partial<InsertCarePlan>): Promise<CarePlan> {
    const [updatedPlan] = await db.update(carePlans).set(updates).where(eq(carePlans.id, id)).returning();
    return updatedPlan;
  }
}

export const storage = new DatabaseStorage();
