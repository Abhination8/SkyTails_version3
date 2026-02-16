import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Dog, User, LayoutDashboard, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [location] = useLocation();
  const { isAuthenticated, logout } = useAuth();

  if (location === "/" || location === "/journey") return null;

  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/profile", label: "My Profile", icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-t border-slate-200 lg:top-0 lg:bottom-auto lg:border-t-0 lg:border-b">
      <div className="max-w-5xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <Dog size={18} />
            </div>
            <span className="font-bold text-lg tracking-tight text-foreground">SkyTails</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                  location === item.href
                    ? "bg-slate-100 text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-slate-50"
                )}
              >
                <item.icon size={16} />
                {item.label}
              </Link>
            ))}
            <button
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
            >
              <LogOut size={16} />
              Sign Out
            </button>
          </div>

          {/* Mobile Nav Placeholder (Basic) */}
          <div className="flex lg:hidden items-center gap-4">
            <Link href="/profile" className="p-2 text-muted-foreground hover:text-foreground">
              <User size={24} />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
