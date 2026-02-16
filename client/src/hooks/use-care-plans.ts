import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type InsertCarePlan } from "@shared/routes";

export function useCarePlan(petId: number) {
  return useQuery({
    queryKey: [api.carePlans.getByPet.path, petId],
    enabled: !!petId,
    queryFn: async () => {
      const url = buildUrl(api.carePlans.getByPet.path, { petId });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch care plan");
      return api.carePlans.getByPet.responses[200].parse(await res.json());
    },
  });
}

export function useCreateCarePlan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: InsertCarePlan) => {
      const res = await fetch(api.carePlans.create.path, {
        method: api.carePlans.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to create care plan");
      return api.carePlans.create.responses[201].parse(await res.json());
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [api.carePlans.getByPet.path, data.petId] });
    },
  });
}

export function useUpdateCarePlan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & Partial<InsertCarePlan>) => {
      const url = buildUrl(api.carePlans.update.path, { id });
      const res = await fetch(url, {
        method: api.carePlans.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });

      if (!res.ok) throw new Error("Failed to update care plan");
      return api.carePlans.update.responses[200].parse(await res.json());
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [api.carePlans.getByPet.path, data.petId] });
    },
  });
}
