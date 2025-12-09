import { Button } from "@/components/ui/button";
import { Shield, Share2, Zap, Flame, Crosshair, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export default function Home() {
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden font-sans selection:bg-primary/30">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Interactive Background */}
        <div className="absolute inset-0 z-0 bg-background">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,95,31,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,95,31,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,hsl(var(--background))_100%)]" />
          <motion.div 
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              background: useTransform(
                [mouseX, mouseY],
                ([x, y]) => `radial-gradient(600px circle at ${x}px ${y}px, rgba(255,95,31,0.15), transparent 40%)`
              )
            }}
          />
        </div>

        <div className="container relative z-10 px-4 pt-20">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              className="text-left space-y-8 order-2 lg:order-1"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1 border border-primary/50 bg-primary/5 backdrop-blur clip-corner group cursor-default">
                <span className="w-2 h-2 bg-primary animate-pulse shadow-[0_0_10px_#ff5f1f]" />
                <span className="font-mono text-sm text-primary tracking-widest uppercase group-hover:text-white transition-colors">Protocol v1.0 Live</span>
              </div>
              
              <div className="relative">
                <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter text-white mb-2 uppercase leading-[0.85]">
                  <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">Kindle</span>
                  <span className="block text-primary text-glow glitch-text" data-text="THE FIRE">THE FIRE</span>
                </h1>
                <div className="h-1 w-24 bg-primary mt-6 mb-6" />
              </div>
              
              <p className="text-xl text-muted-foreground font-mono max-w-lg leading-relaxed border-l-2 border-white/10 pl-6">
                The decentralized spark for a new era. <br/>
                Share location-aware content with zero traces. <br/>
                <span className="text-primary">Burn the centralized web.</span>
              </p>

              <div className="flex flex-col sm:flex-row items-start gap-6 pt-4">
                <Link href="/dashboard">
                  <Button 
                    size="lg" 
                    className="h-14 px-8 text-xl font-display tracking-wider bg-primary hover:bg-primary/90 text-black clip-corner relative overflow-hidden group w-full sm:w-auto"
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                  >
                    <div className="absolute inset-0 bg-white/40 translate-y-full group-hover:translate-y-0 transition-transform duration-300 transform skew-y-12" />
                    <span className="relative flex items-center gap-3">
                      Start Node <ArrowRight className={cn("w-5 h-5 transition-transform duration-300", hovered ? "translate-x-1" : "")} />
                    </span>
                  </Button>
                </Link>
                <Link href="/whitepaper">
                  <Button size="lg" variant="outline" className="h-14 px-8 text-xl font-display tracking-wider border-white/20 text-white hover:bg-white/10 clip-corner w-full sm:w-auto">
                    System_Docs
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Visual/Interactive Element */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative h-[400px] flex items-center justify-center order-1 lg:order-2"
            >
              <DigitalFlame />
            </motion.div>
          </div>
        </div>
        
        {/* Decorative HUD Elements */}
        <div className="absolute bottom-10 right-10 font-mono text-xs text-primary/30 hidden md:block text-right">
          <div className="flex flex-col gap-1">
            <span>Lat: 34.0522 N</span>
            <span>Lng: 118.2437 W</span>
            <span className="text-primary animate-pulse">SIGNAL_STRONG</span>
          </div>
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
              icon={<Flame className="w-10 h-10 text-yellow-400" />}
              title="Ember Mesh"
              description="Infrastructure run by the community. Earn KNDL tokens for hosting encrypted shards on your local rig."
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 border-y border-primary/20 bg-black/50 backdrop-blur-sm">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <StatItem value="12,403" label="Active Sparks" color="text-primary" />
            <StatItem value="1.2 PB" label="Encrypted Data" color="text-cyan-400" />
            <StatItem value="850k" label="Ghost Proofs" color="text-yellow-400" />
            <StatItem value="$4.2M" label="Bounty Pool" color="text-white" />
          </div>
        </div>
      </section>
    </div>
  );
}

function DigitalFlame() {
  return (
    <div className="relative w-64 h-64 md:w-96 md:h-96 flex items-center justify-center">
      {/* Core Glow */}
      <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full animate-pulse" />
      
      {/* Rotating Rings */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute inset-0 border border-primary/30 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 10 + i * 5, repeat: Infinity, ease: "linear", repeatType: "loop" }}
          style={{ 
            width: `${100 - i * 15}%`, 
            height: `${100 - i * 15}%`,
            margin: 'auto',
            borderStyle: i % 2 === 0 ? 'solid' : 'dashed'
          }}
        />
      ))}

      {/* Central Flame Graphic */}
      <motion.div
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.8, 1, 0.8]
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10"
      >
        <Flame className="w-32 h-32 text-primary drop-shadow-[0_0_30px_rgba(255,95,31,0.8)]" strokeWidth={1} />
      </motion.div>

      {/* Floating Particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={`p-${i}`}
          className="absolute w-1 h-1 bg-primary rounded-full"
          initial={{ 
            x: 0, 
            y: 0, 
            opacity: 0 
          }}
          animate={{ 
            x: (Math.random() - 0.5) * 200,
            y: -200 - Math.random() * 100,
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0]
          }}
          transition={{ 
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeOut"
          }}
        />
      ))}
      
      {/* Glitch Overlay */}
      <div className="absolute inset-0 mix-blend-overlay opacity-30 pointer-events-none bg-scanlines" />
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