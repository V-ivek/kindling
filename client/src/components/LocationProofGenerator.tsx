import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Shield, Lock, MapPin, Check, EyeOff, Radio } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { precisionLevels } from "@shared/schema";

const precisionLabels: Record<(typeof precisionLevels)[number], string> = {
  exact: "EXACT (0-10m)",
  precise: "PRECISE (10-100m)",
  local: "LOCAL (100m-1km)",
  regional: "REGIONAL (1-10km)",
};

export function LocationProofGenerator({ onProofGenerated }: { onProofGenerated?: (proof: string) => void }) {
  const [precision, setPrecision] = useState<(typeof precisionLevels)[number]>("local");
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [proof, setProof] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    if (isGenerating) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 1.5;
        });
        
        if (Math.random() > 0.6) {
          const newLog = [
            "INIT_ZK_SNARK_CIRCUIT...",
            "COMPUTING_WITNESS_VECTORS...",
            "HASHING_COORDINATES_SHA256...",
            "VERIFYING_MERKLE_ROOT...",
            "OBFUSCATING_BEARING...",
            "FINALIZING_GROTH16_PROOF...",
            "GENERATING_NULLIFIER...",
            "CHECKING_ANON_SET..."
          ][Math.floor(Math.random() * 8)];
          setLogs(prev => [...prev.slice(-5), `> ${newLog}`]);
        }
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isGenerating]);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(() => {
        setIsGenerating(false);
        const mockProof = "0x" + Array(64).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join("");
        setProof(mockProof);
        if (onProofGenerated) onProofGenerated(mockProof);
      }, 500);
    }
  }, [progress, onProofGenerated]);

  const handleGenerate = () => {
    setProof(null);
    setLogs([]);
    setProgress(0);
    setIsGenerating(true);
  };

  return (
    <Card className="bg-card border-primary/20 clip-corner relative overflow-hidden h-full flex flex-col">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-cyan-400 to-primary opacity-50" />
      
      <CardHeader className="bg-black/20 border-b border-white/5">
        <CardTitle className="flex items-center gap-2 font-display uppercase tracking-widest text-primary">
          <EyeOff className="w-5 h-5" />
          Ghost Protocol
        </CardTitle>
        <CardDescription className="font-mono text-xs text-cyan-500/70">
          Generate Zero-Knowledge Location Proof
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6 pt-6 flex-1 flex flex-col justify-center">
        <div className="space-y-2">
          <label className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Masking Precision</label>
          <Select
            value={precision}
            onValueChange={(value) => setPrecision(value as (typeof precisionLevels)[number])}
            disabled={isGenerating}
          >
            <SelectTrigger className="bg-black/40 border-primary/30 rounded-none font-mono text-sm focus:ring-primary/50 h-10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-primary/30 rounded-none">
              {precisionLevels.map((level) => (
                <SelectItem key={level} value={level} className="font-mono text-xs">
                  {precisionLabels[level]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2 text-[10px] font-mono text-cyan-500 mt-2">
            <Lock className="w-3 h-3" />
            COORDS_ENCRYPTED_AT_SOURCE
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!isGenerating && !proof ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Button 
                className="w-full bg-primary hover:bg-primary/90 text-black font-display tracking-widest uppercase h-12 clip-corner text-lg group"
                onClick={handleGenerate}
              >
                <Radio className="w-5 h-5 mr-2 animate-pulse" />
                Broadcast Proof
              </Button>
            </motion.div>
          ) : isGenerating ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <div className="h-4 bg-black/50 border border-primary/30 skew-x-[-20deg] overflow-hidden p-[2px]">
                <motion.div 
                  className="h-full bg-primary shadow-[0_0_10px_#ff5f1f]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="bg-black/80 p-3 font-mono text-[10px] text-green-500 space-y-1 h-32 overflow-hidden border border-white/10 relative">
                <div className="absolute inset-0 bg-scanlines opacity-20 pointer-events-none" />
                {logs.map((log, i) => (
                  <div key={i} className="opacity-80">{log}</div>
                ))}
                <div className="animate-pulse">_</div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4"
            >
              <div className="p-4 bg-primary/10 border border-primary/50 flex flex-col gap-2 relative overflow-hidden">
                <div className="absolute inset-0 bg-scanlines opacity-10 pointer-events-none" />
                <div className="flex items-center gap-2 text-primary font-display tracking-wider uppercase">
                  <Check className="w-5 h-5" />
                  Identity Masked
                </div>
                <div className="font-mono text-[10px] text-muted-foreground break-all bg-black/50 p-2 border border-white/5">
                  {proof}
                </div>
              </div>
              <Button variant="outline" className="w-full font-mono text-xs rounded-none border-white/10 hover:bg-white/5" onClick={handleGenerate}>
                REGENERATE_TOKEN
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}