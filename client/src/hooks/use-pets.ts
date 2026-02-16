import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type InsertPet } from "@shared/routes";
import { useAuth } from "./use-auth";

export function usePets() {
  const { currentUserId } = useAuth();
  
  return useQuery({
    queryKey: [api.pets.list.path, currentUserId],
    enabled: !!currentUserId,
    queryFn: async () => {
      if (!currentUserId) return [];
      const url = buildUrl(api.pets.list.path, { userId: currentUserId });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch pets");
      return api.pets.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreatePet() {
  const queryClient = useQueryClient();
  const { currentUserId } = useAuth();

  return useMutation({
    mutationFn: async (data: Omit<InsertPet, "userId">) => {
      // In a real app, userId usually comes from the session cookie on backend.
      // For this prototype schema, we send it explicitly if needed, but the hook manages it.
      const payload = { ...data, userId: currentUserId };
      
      const res = await fetch(api.pets.create.path, {
        method: api.pets.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to create pet");
      return api.pets.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.pets.list.path] });
    },
  });
}

export function useUpdatePet() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & Partial<InsertPet>) => {
      const url = buildUrl(api.pets.update.path, { id });
      const res = await fetch(url, {
        method: api.pets.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      
      if (!res.ok) throw new Error("Failed to update pet");
      return api.pets.update.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.pets.list.path] });
    },
  });
}
