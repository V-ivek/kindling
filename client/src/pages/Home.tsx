import { Button } from "@/components/ui/button";
import { Shield, Radio, Share2, Zap, Skull, Flame, Crosshair } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/cyberpunk_pirate_data-ship_burning_with_digital_fire_in_a_neon_city_glitchscape.png";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden font-sans">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Kindling Network" 
            className="w-full h-full object-cover opacity-60 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-scanlines opacity-20 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,hsl(var(--background))_90%)]" />
        </div>

        <div className="container relative z-10 px-4 pt-20">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1 mb-8 border border-primary/50 bg-black/50 backdrop-blur clip-corner">
                <span className="w-2 h-2 bg-primary animate-pulse" />
                <span className="font-mono text-sm text-primary tracking-widest uppercase">System Breach Detected // Mainnet Alpha</span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter text-white mb-6 uppercase leading-[0.85]">
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">Ignite The</span>
                <span className="block text-primary text-glow glitch-text" data-text="SIGNAL">SIGNAL</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-cyan-400/80 font-mono max-w-3xl mx-auto leading-relaxed border-l-2 border-primary/50 pl-6 text-left md:text-center md:border-l-0 md:pl-0">
                Burn the centralized web. A pirate network built on Kusama. <br className="hidden md:block"/>
                Share location-aware content. Zero traces.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12"
            >
              <Link href="/dashboard">
                <Button size="lg" className="h-14 px-10 text-xl font-display tracking-wider bg-primary hover:bg-primary/90 text-black clip-corner relative overflow-hidden group">
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 transform skew-y-12" />
                  <span className="relative flex items-center gap-2">
                    Jack In <Zap className="w-6 h-6 fill-current" />
                  </span>
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-14 px-10 text-xl font-display tracking-wider border-cyan-500/50 text-cyan-400 hover:bg-cyan-950/30 hover:text-cyan-300 clip-corner">
                Whitepaper_v1.0
              </Button>
            </motion.div>
          </div>
        </div>
        
        {/* Decorative HUD Elements */}
        <div className="absolute bottom-10 left-10 font-mono text-xs text-primary/50 hidden md:block">
          COORD: 34.0522° N, 118.2437° W<br/>
          NET_STATUS: UNSTABLE<br/>
          ENCRYPTION: AES-256-GCM
        </div>
        <div className="absolute top-1/2 right-10 -translate-y-1/2 w-1 h-32 bg-primary/20 hidden md:block">
          <div className="w-full h-1/3 bg-primary animate-pulse" />
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 bg-background border-t border-primary/20 relative">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
        <div className="container px-4 mx-auto relative z-10">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Shield className="w-10 h-10 text-primary" />}
              title="Ghost Protocol"
              description="Prove your zone without revealing coordinates. ZK-SNARKs shield your physical location from the corporate eye."
            />
            <FeatureCard 
              icon={<Crosshair className="w-10 h-10 text-cyan-400" />}
              title="Dead Reckoning"
              description="Navigate to content drops using compass bearings. No map pins. Hunt for the signal in the real world."
            />
            <FeatureCard 
              icon={<Skull className="w-10 h-10 text-yellow-400" />}
              title="Pirate Mesh"
              description="Infrastructure run by the outcasts. Earn KNDL tokens for hosting encrypted shards on your local rig."
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 border-y border-primary/20 bg-black/50 backdrop-blur-sm">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <StatItem value="12,403" label="Rogue Nodes" color="text-primary" />
            <StatItem value="1.2 PB" label="Encrypted Data" color="text-cyan-400" />
            <StatItem value="850k" label="Ghost Proofs" color="text-yellow-400" />
            <StatItem value="$4.2M" label="Bounty Pool" color="text-white" />
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 bg-card/50 border border-white/5 hover:border-primary/50 transition-all group relative overflow-hidden clip-corner-tl">
      <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-bl-full transform translate-x-10 -translate-y-10 group-hover:bg-primary/10 transition-colors" />
      
      <div className="mb-6 p-4 bg-black/50 border border-white/10 w-fit group-hover:scale-110 transition-transform duration-300 group-hover:border-primary/50 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
        {icon}
      </div>
      <h3 className="text-2xl font-display font-bold mb-4 group-hover:text-primary transition-colors uppercase tracking-wide">{title}</h3>
      <p className="text-muted-foreground font-mono leading-relaxed text-sm">{description}</p>
    </div>
  );
}

function StatItem({ value, label, color }: { value: string, label: string, color: string }) {
  return (
    <div className="space-y-2 relative group cursor-default">
      <div className={cn("text-5xl font-display font-bold text-glow", color)}>{value}</div>
      <div className="text-xs font-mono text-muted-foreground uppercase tracking-[0.2em] group-hover:text-white transition-colors">
        {label}
      </div>
      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary group-hover:w-1/2 transition-all duration-300" />
    </div>
  );
}