import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { User, CreditCard, Settings, Bell, LogOut } from "lucide-react";
import { useLocation } from "wouter";

export default function Profile() {
  const { logout, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  if (!isAuthenticated) {
     setLocation("/login");
     return null;
  }

  const sections = [
    { title: "Account", icon: User, items: ["Personal Information", "Login & Security"] },
    { title: "Payment Methods", icon: CreditCard, items: ["Linked Cards", "Billing History"] },
    { title: "Notifications", icon: Bell, items: ["Email Preferences", "Push Notifications"] },
    { title: "Settings", icon: Settings, items: ["App Appearance", "Privacy"] },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-24 lg:pb-8">
       <header className="bg-white border-b border-slate-100 sticky top-0 z-30">
        <div className="max-w-2xl mx-auto px-4 h-16 flex items-center justify-between">
          <span className="font-bold text-lg">My Profile</span>
          <Button variant="ghost" size="sm" onClick={logout} className="text-destructive hover:bg-destructive/10">
            <LogOut size={16} className="mr-2" /> Sign Out
          </Button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        {sections.map((section) => (
          <Card key={section.title} className="border-none shadow-sm overflow-hidden">
            <CardHeader className="bg-white border-b border-slate-50 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-600">
                  <section.icon size={16} />
                </div>
                <CardTitle className="text-base font-semibold">{section.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-50">
                {section.items.map((item) => (
                  <button 
                    key={item}
                    className="w-full text-left px-6 py-4 text-sm hover:bg-slate-50 transition-colors flex justify-between items-center group"
                  >
                    {item}
                    <span className="text-slate-300 group-hover:text-primary transition-colors">→</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </main>
    </div>
  );
}
