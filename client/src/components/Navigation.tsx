import { Link, useLocation } from "wouter";
import { Flame, Map, Shield, LayoutDashboard, Radio } from "lucide-react";
import { WalletConnect } from "./WalletConnect";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "NET", icon: Map },
    { href: "/dashboard", label: "DECK", icon: LayoutDashboard },
    { href: "/publish", label: "SIGNAL", icon: Radio },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b-2 border-primary/20 bg-background/90 backdrop-blur-md">
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
      <div className="container mx-auto px-4 h-16 flex items-center justify-between relative">
        {/* Decorative corner elements */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-primary" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-primary" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-primary" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-primary" />

        <Link href="/">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative p-2">
              <div className="absolute inset-0 bg-primary/20 transform skew-x-12 group-hover:bg-primary/40 transition-colors border border-primary/30" />
              <Flame className="w-6 h-6 text-primary relative z-10 animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-2xl tracking-wider text-foreground leading-none">
                KINDLING
              </span>
              <span className="font-mono text-[10px] text-primary tracking-[0.3em] leading-none">
                NET.EMBER
              </span>
            </div>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-4">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={cn(
                    "relative px-6 py-2 group cursor-pointer overflow-hidden",
                    isActive ? "text-background" : "text-muted-foreground hover:text-primary"
                  )}
                >
                  {/* Background shape */}
                  <div 
                    className={cn(
                      "absolute inset-0 transform -skew-x-12 transition-all duration-300 border border-transparent",
                      isActive 
                        ? "bg-primary border-primary" 
                        : "bg-white/5 border-white/10 group-hover:border-primary/50 group-hover:bg-white/10"
                    )}
                  />
                  
                  <div className="relative z-10 flex items-center gap-2 font-display tracking-widest text-sm">
                    <item.icon className={cn("w-4 h-4", isActive && "animate-pulse")} />
                    {item.label}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end mr-4">
            <span className="font-mono text-[10px] text-muted-foreground">SYS.STATUS</span>
            <span className="font-mono text-xs text-green-500 animate-pulse">ONLINE</span>
          </div>
          <WalletConnect />
        </div>
      </div>
    </nav>
  );
}