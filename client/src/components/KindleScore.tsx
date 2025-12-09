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
import { Zap, HardDrive, Wifi, Clock } from "lucide-react";

const data = [
  { subject: "Storage", A: 120, fullMark: 150 },
  { subject: "Compute", A: 98, fullMark: 150 },
  { subject: "Bandwidth", A: 86, fullMark: 150 },
  { subject: "Uptime", A: 99, fullMark: 150 },
  { subject: "Reputation", A: 85, fullMark: 150 },
  { subject: "Quality", A: 65, fullMark: 150 },
];

export function KindleScore({ score = 1250 }: { score?: number }) {
  return (
    <Card className="h-full bg-card/50 backdrop-blur-sm border-white/10">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              Kindle Score
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                Level 4
              </Badge>
            </CardTitle>
            <CardDescription>Resource contribution metrics</CardDescription>
          </div>
          <div className="text-3xl font-mono font-bold text-primary text-glow">
            {score}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
              <PolarGrid stroke="rgba(255,255,255,0.1)" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12 }}
              />
              <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
              <Radar
                name="My Node"
                dataKey="A"
                stroke="hsl(32, 95%, 55%)"
                fill="hsl(32, 95%, 55%)"
                fillOpacity={0.3}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "hsl(var(--background))", 
                  borderColor: "rgba(255,255,255,0.1)",
                  color: "hsl(var(--foreground))"
                }}
                itemStyle={{ color: "hsl(var(--primary))" }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="flex items-center gap-2 p-2 rounded bg-white/5">
            <HardDrive className="w-4 h-4 text-blue-400" />
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">Storage</span>
              <span className="font-mono text-sm">2.4 TB</span>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2 rounded bg-white/5">
            <Zap className="w-4 h-4 text-yellow-400" />
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">Compute</span>
              <span className="font-mono text-sm">128 vCPU</span>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2 rounded bg-white/5">
            <Wifi className="w-4 h-4 text-green-400" />
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">Bandwidth</span>
              <span className="font-mono text-sm">1.2 Gbps</span>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2 rounded bg-white/5">
            <Clock className="w-4 h-4 text-purple-400" />
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">Uptime</span>
              <span className="font-mono text-sm">99.9%</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}