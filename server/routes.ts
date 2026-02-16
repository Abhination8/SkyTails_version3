import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Users
  app.post(api.users.create.path, async (req, res) => {
    try {
      const input = api.users.create.input.parse(req.body);
      const user = await storage.createUser(input);
      res.status(201).json(user);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post(api.users.login.path, async (req, res) => {
    // Mock login for prototype
    const { email } = req.body;
    const user = await storage.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    res.json(user);
  });

  // Pets
  app.post(api.pets.create.path, async (req, res) => {
    try {
      const input = api.pets.create.input.parse(req.body);
      // Ensure user exists (in a real app we'd get userId from session)
      const pet = await storage.createPet(input);
      res.status(201).json(pet);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.pets.list.path, async (req, res) => {
    const userId = Number(req.params.userId);
    const pets = await storage.getPetsByUserId(userId);
    res.json(pets);
  });

  app.put(api.pets.update.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const input = api.pets.update.input.parse(req.body);
      const pet = await storage.updatePet(id, input);
      res.json(pet);
    } catch (err) {
       if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(404).json({ message: "Pet not found" });
    }
  });

  // Care Plans
  app.post(api.carePlans.create.path, async (req, res) => {
    try {
      const input = api.carePlans.create.input.parse(req.body);
      const plan = await storage.createCarePlan(input);
      res.status(201).json(plan);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.carePlans.getByPet.path, async (req, res) => {
    const petId = Number(req.params.petId);
    const plan = await storage.getCarePlanByPetId(petId);
    if (!plan) {
      return res.status(404).json({ message: "Care plan not found" });
    }
    res.json(plan);
  });
  
  app.put(api.carePlans.update.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const input = api.carePlans.update.input.parse(req.body);
      const plan = await storage.updateCarePlan(id, input);
      res.json(plan);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(404).json({ message: "Care plan not found" });
    }
  });

  // Seed data function (executed if no users exist)
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingUser = await storage.getUserByEmail("demo@skytails.com");
  if (!existingUser) {
    const user = await storage.createUser({
      email: "demo@skytails.com",
      password: "password123",
      name: "Alex Johnson"
    });

    const pet = await storage.createPet({
      userId: user.id,
      name: "Luna",
      type: "dog",
      age: 2,
      concern: "unexpected_bills",
      breed: "Golden Retriever"
    });

    await storage.createCarePlan({
      petId: pet.id,
      contributionAmount: 10,
      investmentStrategy: "balanced"
    });
    
    console.log("Database seeded with demo data");
  }
}
