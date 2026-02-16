import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation } from "@/components/Navigation";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/Landing";
import Journey from "@/pages/Journey";
import Dashboard from "@/pages/Dashboard";
import Profile from "@/pages/Profile";
import Login from "@/pages/Login";
import MyPet from "@/pages/MyPet";
import MyCareFund from "@/pages/MyCareFund";
import ProfileVerification from "@/pages/ProfileVerification";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/journey" component={Journey} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/profile" component={Profile} />
      <Route path="/login" component={Login} />
      <Route path="/mypet" component={MyPet} />
      <Route path="/carefund" component={MyCareFund} />
      <Route path="/verification" component={ProfileVerification} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="font-sans antialiased text-foreground bg-background min-h-screen selection:bg-primary/20 selection:text-primary">
          <Router />
          <Navigation />
          <Toaster />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
