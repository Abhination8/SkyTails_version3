import { useAuth } from "@/hooks/use-auth";
import { usePets } from "@/hooks/use-pets";
import { useCarePlan } from "@/hooks/use-care-plans";
import { GrowthChart } from "@/components/GrowthChart";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ShieldCheck,
  TrendingUp,
  AlertCircle,
  Plus,
  Dog,
  Cat,
  Bird,
} from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { currentUserId, isAuthenticated } = useAuth();
  const { data: pets, isLoading: petsLoading } = usePets();

  const activePet = pets?.[0];
  const { data: carePlan } = useCarePlan(activePet?.id || 0);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-4">
            Please log in to view dashboard
          </h2>
          <Link href="/login">
            <Button>Log In</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (petsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-12 h-12 bg-slate-200 rounded-full mb-4" />
          <div className="h-4 w-32 bg-slate-200 rounded" />
        </div>
      </div>
    );
  }

  if (!activePet) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background p-6 text-center">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
          <Dog size={32} />
        </div>
        <h2 className="text-2xl font-bold mb-2">No pets found</h2>
        <p className="text-muted-foreground mb-8 max-w-md">
          It looks like you haven't started your journey yet. Let's get your
          companion set up.
        </p>
        <Link href="/journey">
          <Button
            size="lg"
            className="rounded-full shadow-lg shadow-primary/20"
          >
            Add Your Pet
          </Button>
        </Link>
      </div>
    );
  }

  const PetIcon =
    activePet.type === "cat" ? Cat : activePet.type === "dog" ? Dog : Bird;

  return (
    <div className="min-h-screen bg-slate-50 pb-24 lg:pb-8">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between">
          <span className="font-bold text-lg tracking-tight">SkyTails</span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-600">
              Hi, Pet Parent
            </span>
            <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-slate-500">PP</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 lg:px-8 py-8 space-y-8">
        {/* Welcome */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Overview</h1>

            {/* Founder-level polish line */}
            <p className="text-sm text-gray-500 mt-1">
              Bosco’s future care plan powered by SkyTails AI
            </p>

            <p className="text-muted-foreground">
              Tracking {activePet.name}'s wellness journey
            </p>
          </div>

          <Button className="rounded-full shadow-sm bg-white text-primary hover:bg-slate-50 border border-slate-200">
            <Plus size={16} className="mr-2" /> Add Expense
          </Button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          >
            <Card className="h-full border-none shadow-lg shadow-blue-900/5 bg-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <PetIcon size={80} />
              </div>

              <div className="p-6 flex flex-col h-full justify-between">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center text-primary shadow-inner">
                    <PetIcon size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{activePet.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {activePet.age} years old • {activePet.type}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Plan Status</span>
                    <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold flex items-center gap-1">
                      <ShieldCheck size={12} /> Active
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Contribution</span>
                    <span className="font-semibold">
                      ${carePlan?.contributionAmount}/week
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Readiness Score */}
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          >
            <Card className="h-full border-none shadow-lg shadow-blue-900/5 bg-gradient-to-br from-primary to-blue-600 text-white p-6 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />

              <div>
                <h3 className="font-medium text-white/90 flex items-center gap-2">
                  <TrendingUp size={18} /> Readiness Score
                </h3>
              </div>

              <div className="mt-4">
                <div className="text-5xl font-bold mb-2">84</div>
                <p className="text-white/80 text-sm">
                  Excellent! You're on track for {activePet.name}'s predicted
                  needs.
                </p>
              </div>

              <div className="w-full bg-white/20 h-1.5 rounded-full mt-6 overflow-hidden">
                <motion.div
                  className="bg-white h-full"
                  initial={{ width: 0 }}
                  animate={{ width: "84%" }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                />
              </div>
            </Card>
          </motion.div>

          {/* Alert Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          >
            <Card className="h-full border-none shadow-lg shadow-blue-900/5 bg-white p-6 flex flex-col justify-center items-center text-center space-y-4">
              <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center">
                <AlertCircle size={24} />
              </div>

              <div>
                <h3 className="font-bold text-foreground">Upcoming Vaccine</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Rabies booster due in 2 weeks.
                </p>
              </div>

              <Button
                variant="outline"
                size="sm"
                className="rounded-full w-full"
              >
                Schedule Vet
              </Button>
            </Card>
          </motion.div>
        </div>

        {/* Chart */}
        <section>
          <GrowthChart />
        </section>
      </main>
    </div>
  );
}
