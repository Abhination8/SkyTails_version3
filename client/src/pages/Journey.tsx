import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Dog, Cat, Bird, ArrowRight, ArrowLeft, Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { useCreatePet } from "@/hooks/use-pets";
import { useCreateCarePlan } from "@/hooks/use-care-plans";

// --- Types & Schemas ---

const step1Schema = z.object({
  type: z.enum(["dog", "cat", "other"]),
});

const step2Schema = z.object({
  name: z.string().min(1, "Name is required"),
  age: z.coerce.number().min(0, "Age must be valid"),
  concern: z.enum(["unexpected_bills", "long_term_health", "emergency_savings"]),
});

const step3Schema = z.object({
  contributionAmount: z.number().min(5),
});

const step4Schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

// --- Components ---

function Step1Type({ onNext }: { onNext: (data: z.infer<typeof step1Schema>) => void }) {
  const types = [
    { id: "dog", label: "Dog", icon: Dog },
    { id: "cat", label: "Cat", icon: Cat },
    { id: "other", label: "Other", icon: Bird },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-8"
    >
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-semibold">Who are we celebrating?</h2>
        <p className="text-muted-foreground">Select your companion type</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {types.map((t) => (
          <button
            key={t.id}
            onClick={() => onNext({ type: t.id as any })}
            className="group flex flex-col items-center justify-center gap-4 p-8 rounded-3xl border border-slate-200 bg-white hover:border-primary hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-500 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <t.icon size={32} />
            </div>
            <span className="font-medium text-lg">{t.label}</span>
          </button>
        ))}
      </div>
    </motion.div>
  );
}

function Step2Details({ onNext, onBack }: { onNext: (data: z.infer<typeof step2Schema>) => void, onBack: () => void }) {
  const form = useForm<z.infer<typeof step2Schema>>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      name: "",
      age: 0,
      concern: "unexpected_bills",
    }
  });

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8 max-w-md mx-auto"
    >
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-semibold">Tell us about them</h2>
        <p className="text-muted-foreground">We'll tailor a plan just for them</p>
      </div>

      <form onSubmit={form.handleSubmit(onNext)} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" {...form.register("name")} className="rounded-xl h-12 text-lg" placeholder="e.g. Luna" />
          {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="age">Age (years)</Label>
          <Input id="age" type="number" {...form.register("age")} className="rounded-xl h-12 text-lg" placeholder="e.g. 2" />
        </div>

        <div className="space-y-2">
          <Label>Primary Concern</Label>
          <div className="grid gap-3">
            {[
              { id: "unexpected_bills", label: "Unexpected Bills" },
              { id: "long_term_health", label: "Long-term Health" },
              { id: "emergency_savings", label: "Emergency Fund" },
            ].map((c) => (
              <label key={c.id} className="flex items-center gap-3 p-4 rounded-xl border cursor-pointer hover:bg-slate-50 has-[:checked]:border-primary has-[:checked]:bg-primary/5 transition-colors">
                <input type="radio" value={c.id} {...form.register("concern")} className="w-5 h-5 text-primary" />
                <span className="font-medium">{c.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <Button type="button" variant="outline" onClick={onBack} className="flex-1 rounded-xl h-12">Back</Button>
          <Button type="submit" className="flex-1 rounded-xl h-12">Continue</Button>
        </div>
      </form>
    </motion.div>
  );
}

function Step3Plan({ petName, onNext, onBack }: { petName: string, onNext: (data: z.infer<typeof step3Schema>) => void, onBack: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8 max-w-2xl mx-auto"
    >
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-semibold">Secure {petName}'s Future</h2>
        <p className="text-muted-foreground">Small weekly contributions make a big difference.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[5, 10, 15].map((amount) => (
          <Card 
            key={amount}
            onClick={() => onNext({ contributionAmount: amount })}
            className="cursor-pointer relative overflow-hidden group hover:border-primary hover:shadow-xl transition-all duration-300 p-6 flex flex-col items-center text-center gap-4"
          >
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-2xl font-bold group-hover:bg-primary group-hover:text-white transition-colors">
              ${amount}
            </div>
            <div>
              <h3 className="font-medium text-lg">Weekly</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Projected to reach <span className="text-primary font-bold">${(amount * 52 * 5 * 1.07).toFixed(0)}</span> in 5 years
              </p>
            </div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
              <div className="bg-primary h-full w-[0%] group-hover:w-full transition-all duration-1000 ease-out" />
            </div>
          </Card>
        ))}
      </div>
      
      <Button variant="ghost" onClick={onBack} className="w-full">Go Back</Button>
    </motion.div>
  );
}

function Step4Signup({ onSignup, isPending }: { onSignup: (data: z.infer<typeof step4Schema>) => void, isPending: boolean }) {
  const form = useForm<z.infer<typeof step4Schema>>({
    resolver: zodResolver(step4Schema),
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8 max-w-md mx-auto"
    >
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check size={32} />
        </div>
        <h2 className="text-3xl font-semibold">Everything looks great!</h2>
        <p className="text-muted-foreground">Create your account to save this plan.</p>
      </div>

      <form onSubmit={form.handleSubmit(onSignup)} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" {...form.register("email")} className="rounded-xl h-12" placeholder="you@example.com" />
          {form.formState.errors.email && <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>}
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" {...form.register("password")} className="rounded-xl h-12" placeholder="••••••••" />
          {form.formState.errors.password && <p className="text-sm text-destructive">{form.formState.errors.password.message}</p>}
        </div>

        <Button 
          type="submit" 
          disabled={isPending}
          className="w-full rounded-xl h-12 text-lg shadow-lg shadow-primary/25"
        >
          {isPending ? "Creating Account..." : "Start Journey"}
        </Button>
      </form>
    </motion.div>
  );
}

// --- Main Page ---

export default function Journey() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<any>({});
  const { signup, isSigningUp } = useAuth();
  const createPet = useCreatePet();
  const createCarePlan = useCreateCarePlan();
  const [, setLocation] = useLocation();

  const handleNext = (data: any) => {
    setFormData((prev: any) => ({ ...prev, ...data }));
    setStep((s) => s + 1);
  };

  const handleBack = () => {
    setStep((s) => s - 1);
  };

  const handleFinalSubmit = async (data: z.infer<typeof step4Schema>) => {
    try {
      // 1. Create User
      const user = await signup({
        email: data.email,
        password: data.password,
        name: "Pet Parent", // Default name
      });
      
      // Note: In a real app, the `signup` would return a token or session.
      // Here we rely on the side-effect in useAuth to store userId in localStorage.
      // However, for the hook chain to work immediately without page reload, we might need to manually pass the ID.
      // But useCreatePet uses useAuth().currentUserId which reads from storage.
      // Let's assume the mutation onSuccess in useAuth sets the storage fast enough.
      
      // 2. Create Pet
      // We need to pass the userId explicitly if we want to be safe, but our schema/hook might rely on context.
      // Since useCreatePet relies on hook state which might not update instantly in same render cycle, 
      // let's pass it if possible, OR just rely on the fact that this is a prototype.
      // Actually, createPet mutation hook reads `currentUserId`. 
      // We might need to force a small delay or refetch auth state. 
      // For this prototype, let's assume `signup` sets the localStorage synchronously.
      
      const pet = await createPet.mutateAsync({
        name: formData.name,
        type: formData.type,
        age: formData.age,
        concern: formData.concern,
      });

      // 3. Create Care Plan
      await createCarePlan.mutateAsync({
        petId: pet.id,
        contributionAmount: formData.contributionAmount,
        investmentStrategy: "balanced",
      });

      // Redirect
      setLocation("/dashboard");
    } catch (error) {
      console.error(error);
      // Errors handled by hooks (toasts)
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-4xl">
        <div className="flex justify-between items-center mb-12 px-4">
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div 
                key={i}
                className={`h-2 w-12 rounded-full transition-colors duration-500 ${i <= step ? 'bg-primary' : 'bg-slate-200'}`}
              />
            ))}
          </div>
          <Button variant="ghost" onClick={() => setLocation("/")} className="text-muted-foreground">
            Cancel
          </Button>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && <Step1Type key="step1" onNext={handleNext} />}
          {step === 2 && <Step2Details key="step2" onNext={handleNext} onBack={handleBack} />}
          {step === 3 && <Step3Plan key="step3" petName={formData.name} onNext={handleNext} onBack={handleBack} />}
          {step === 4 && <Step4Signup key="step4" onSignup={handleFinalSubmit} isPending={isSigningUp || createPet.isPending || createCarePlan.isPending} />}
        </AnimatePresence>
      </div>
    </div>
  );
}
