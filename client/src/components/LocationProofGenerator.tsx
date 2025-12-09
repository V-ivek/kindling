import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Shield, Lock, Globe, MapPin, Loader2, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export function LocationProofGenerator({ onProofGenerated }: { onProofGenerated?: (proof: string) => void }) {
  const [precision, setPrecision] = useState("local");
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
          return prev + 2;
        });
        
        // Add fake log lines
        if (Math.random() > 0.7) {
          const newLog = [
            "Generating zk-SNARK constraints...",
            "Computing witness...",
            "Hashing location coordinates...",
            "Verifying Merkle path...",
            "Obfuscating exact bearing...",
            "Finalizing Groth16 proof..."
          ][Math.floor(Math.random() * 6)];
          setLogs(prev => [...prev.slice(-4), `> ${newLog}`]);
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
    <Card className="bg-card/50 backdrop-blur-sm border-white/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          ZK-Location Proof
        </CardTitle>
        <CardDescription>Generate a privacy-preserving location proof</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Precision Level</label>
          <Select value={precision} onValueChange={setPrecision} disabled={isGenerating}>
            <SelectTrigger className="bg-background/50 border-white/10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="exact">Exact (0-10m)</SelectItem>
              <SelectItem value="precise">Precise (10-100m)</SelectItem>
              <SelectItem value="local">Local (100m-1km)</SelectItem>
              <SelectItem value="regional">Regional (1-10km)</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
            <Lock className="w-3 h-3" />
            Your exact coordinates never leave your device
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
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium h-12"
                onClick={handleGenerate}
              >
                <MapPin className="w-4 h-4 mr-2" />
                Generate Proof
              </Button>
            </motion.div>
          ) : isGenerating ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-primary"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="bg-black/40 rounded p-3 font-mono text-xs text-green-400 space-y-1 h-24 overflow-hidden border border-white/5">
                {logs.map((log, i) => (
                  <div key={i}>{log}</div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4"
            >
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex flex-col gap-2">
                <div className="flex items-center gap-2 text-green-500 font-medium">
                  <Check className="w-4 h-4" />
                  Proof Generated Successfully
                </div>
                <div className="font-mono text-xs text-muted-foreground break-all bg-background/50 p-2 rounded border border-white/5">
                  {proof}
                </div>
              </div>
              <Button variant="outline" className="w-full" onClick={handleGenerate}>
                Generate New Proof
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}