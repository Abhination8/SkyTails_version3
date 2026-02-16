import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertUser } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { z } from "zod";

// Mock Auth Hook for Prototype
// In a real app, this would use /api/me and handle sessions via cookies
export function useAuth() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();

  // Login Mutation
  const loginMutation = useMutation({
    mutationFn: async (credentials: { email: string; password: string }) => {
      const res = await fetch(api.users.login.path, {
        method: api.users.login.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });
      
      if (!res.ok) {
        if (res.status === 401) throw new Error("Invalid credentials");
        throw new Error("Login failed");
      }
      
      return api.users.login.responses[200].parse(await res.json());
    },
    onSuccess: (user) => {
      // For prototype: store user ID in local storage to simulate session persistence across refreshes
      localStorage.setItem("skytails_user_id", user.id.toString());
      toast({ title: "Welcome back", description: `Signed in as ${user.email}` });
      setLocation("/dashboard");
    },
    onError: (error) => {
      toast({ variant: "destructive", title: "Login Failed", description: error.message });
    }
  });

  // Signup Mutation
  const signupMutation = useMutation({
    mutationFn: async (data: InsertUser) => {
      const res = await fetch(api.users.create.path, {
        method: api.users.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create account");
      }
      
      return api.users.create.responses[201].parse(await res.json());
    },
    onSuccess: (user) => {
      localStorage.setItem("skytails_user_id", user.id.toString());
      toast({ title: "Account Created", description: "Your journey begins!" });
    },
    onError: (error) => {
      toast({ variant: "destructive", title: "Signup Error", description: error.message });
    }
  });

  const logout = () => {
    localStorage.removeItem("skytails_user_id");
    setLocation("/");
    toast({ title: "Signed out" });
  };

  // Helper to get current user ID (Prototype only)
  const currentUserId = typeof window !== 'undefined' 
    ? parseInt(localStorage.getItem("skytails_user_id") || "0") 
    : 0;

  return {
    login: loginMutation.mutate,
    signup: signupMutation.mutateAsync, // Async so we can chain it in the wizard
    logout,
    isLoggingIn: loginMutation.isPending,
    isSigningUp: signupMutation.isPending,
    isAuthenticated: !!currentUserId,
    currentUserId,
  };
}
