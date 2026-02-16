import { z } from 'zod';
import { insertUserSchema, insertPetSchema, insertCarePlanSchema, pets, carePlans, users } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  users: {
    create: {
      method: 'POST' as const,
      path: '/api/users' as const,
      input: insertUserSchema,
      responses: {
        201: z.custom<typeof users.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    login: {
      method: 'POST' as const,
      path: '/api/users/login' as const,
      input: z.object({ email: z.string(), password: z.string() }),
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: z.object({ message: z.string() }),
      },
    }
  },
  pets: {
    create: {
      method: 'POST' as const,
      path: '/api/pets' as const,
      input: insertPetSchema.extend({ userId: z.number() }),
      responses: {
        201: z.custom<typeof pets.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    list: {
      method: 'GET' as const,
      path: '/api/users/:userId/pets' as const,
      responses: {
        200: z.array(z.custom<typeof pets.$inferSelect>()),
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/pets/:id' as const,
      input: insertPetSchema.partial(),
      responses: {
        200: z.custom<typeof pets.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    }
  },
  carePlans: {
    create: {
      method: 'POST' as const,
      path: '/api/care-plans' as const,
      input: insertCarePlanSchema,
      responses: {
        201: z.custom<typeof carePlans.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    getByPet: {
      method: 'GET' as const,
      path: '/api/pets/:petId/care-plan' as const,
      responses: {
        200: z.custom<typeof carePlans.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/care-plans/:id' as const,
      input: insertCarePlanSchema.partial(),
      responses: {
        200: z.custom<typeof carePlans.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
