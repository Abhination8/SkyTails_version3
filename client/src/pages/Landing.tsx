import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Shield, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

// Static Hero image from Unsplash
// HTML Comment: Golden Retriever puppy running in grass, representing joy and future
const HERO_IMAGE = "https://images.unsplash.com/photo-1601758177266-bc599de87707?q=80&w=2070&auto=format&fit=crop";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Decorative gradient blobs */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-200/30 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 py-12 lg:py-24 relative z-10">
        <header className="flex justify-between items-center mb-16 lg:mb-24">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/30">
              <Heart size={20} fill="currentColor" />
            </div>
            <span className="text-xl font-bold tracking-tight">SkyTails</span>
          </div>
          <Link href="/login">
            <Button variant="ghost" className="rounded-full hover:bg-white/50">Log In</Button>
          </Link>
        </header>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl lg:text-7xl font-semibold leading-[1.1] mb-8 text-balance text-foreground">
              Every pet has a <span className="text-primary">future</span> worth planning for.
            </h1>
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-lg">
              Secure your companion's health and happiness with an intelligent care fund that grows with them.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/journey">
                <Button size="lg" className="rounded-full h-14 px-8 text-lg shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 transition-all">
                  Start Their Journey <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
            
            <div className="mt-12 flex items-center gap-8 text-sm font-medium text-slate-500">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" /> Bank-grade security
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" /> Smart growth
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl shadow-blue-900/20 relative z-10">
              <img 
                src={HERO_IMAGE} 
                alt="Happy puppy running" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <div className="glass-panel p-4 rounded-2xl flex items-center gap-4 bg-white/10 border-white/20 backdrop-blur-md">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary font-bold shadow-sm">
                    $15
                  </div>
                  <div>
                    <p className="font-semibold">Weekly Contribution</p>
                    <p className="text-white/80 text-sm">Projected: $5,240 in 5 years</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative background element behind image */}
            <div className="absolute -inset-4 border border-primary/20 rounded-[3.5rem] -z-10 rotate-3" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
