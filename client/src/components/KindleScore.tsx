import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, HardDrive, Wifi, Clock, Activity } from "lucide-react";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import type { NodeMetrics } from "@shared/schema";

export function KindleScore() {
  const { data: metrics } = useQuery<NodeMetrics>({
    queryKey: ["nodeMetrics"],
    queryFn: async () => {
      const response = await fetch("/api/node/metrics");
      if (!response.ok) throw new Error("Failed to fetch metrics");
      return response.json();
    },
  });

  const data = metrics ? [
    { subject: "STORAGE", A: metrics.storage, fullMark: 150 },
    { subject: "COMPUTE", A: metrics.compute, fullMark: 150 },
    { subject: "BANDWIDTH", A: metrics.bandwidth, fullMark: 150 },
    { subject: "UPTIME", A: metrics.uptime, fullMark: 150 },
    { subject: "REP", A: metrics.reputation, fullMark: 150 },
    { subject: "QUALITY", A: metrics.quality, fullMark: 150 },
  ] : [];

  return (
    <Card className="h-full bg-card border-primary/20 clip-corner relative overflow-hidden">
      <div className="absolute top-0 right-0 p-2 opacity-20">
        <Activity className="w-24 h-24 text-primary" />
      </div>
      
      <CardHeader className="bg-black/20 border-b border-white/5 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 font-display tracking-wider uppercase text-lg">
              Node Performance
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/50 rounded-none font-mono text-[10px] tracking-widest">
                LVL.04
              </Badge>
            </CardTitle>
            <CardDescription className="font-mono text-xs uppercase tracking-wider text-cyan-500/70">
              Metrics // Real-time
            </CardDescription>
          </div>
          <div className="text-4xl font-display font-bold text-primary text-glow tracking-tighter">
            {metrics?.kindleScore ?? 1250}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-6 relative">
        <div className="absolute inset-0 bg-scanlines opacity-5 pointer-events-none" />
        
        <div className="h-[250px] w-full mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
              <PolarGrid stroke="rgba(255, 95, 31, 0.2)" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: "rgba(255, 255, 255, 0.5)", fontSize: 10, fontFamily: "Share Tech Mono" }}
              />
              <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
              <Radar
                name="My Node"
                dataKey="A"
                stroke="hsl(15, 100%, 60%)"
                strokeWidth={2}
                fill="hsl(15, 100%, 60%)"
                fillOpacity={0.2}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "#000", 
                  borderColor: "hsl(15, 100%, 60%)",
                  color: "#fff",
                  fontFamily: "Share Tech Mono",
                  fontSize: "12px"
                }}
                itemStyle={{ color: "hsl(15, 100%, 60%)" }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <StatRow icon={HardDrive} label="STORAGE" value="2.4 TB" color="text-cyan-400" />
          <StatRow icon={Zap} label="COMPUTE" value="128 vCPU" color="text-yellow-400" />
          <StatRow icon={Wifi} label="BANDWIDTH" value="1.2 Gbps" color="text-green-400" />
          <StatRow icon={Clock} label="UPTIME" value="99.9%" color="text-purple-400" />
        </div>
      </CardContent>
    </Card>
  );
}

function StatRow({ icon: Icon, label, value, color }: { icon: any, label: string, value: string, color: string }) {
  return (
    <div className="flex items-center gap-3 p-2 bg-black/40 border border-white/5 hover:border-white/20 transition-colors clip-corner-tl">
      <Icon className={cn("w-4 h-4", color)} />
      <div className="flex flex-col">
        <span className="text-[10px] text-muted-foreground font-mono tracking-widest">{label}</span>
        <span className="font-display font-bold text-sm tracking-wide">{value}</span>
      </div>
    </div>
  );
}