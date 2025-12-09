import { PublisherMap } from "@/components/PublisherMap";
import { KindleScore } from "@/components/KindleScore";
import { LocationProofGenerator } from "@/components/LocationProofGenerator";
import { motion } from "framer-motion";

export default function Dashboard() {
  return (
    <div className="container mx-auto px-4 py-24 space-y-8 max-w-7xl">
      <div className="flex flex-col md:flex-row items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-4xl font-display font-bold text-white mb-2 uppercase tracking-wide">
            Command <span className="text-primary">Deck</span>
          </h1>
          <p className="font-mono text-sm text-cyan-500/80 tracking-wider">
            :: SYSTEM_READY :: NODE_ID_8X92 ::
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono bg-black/40 text-green-500 px-4 py-2 border border-green-500/30 clip-corner">
          <span className="w-2 h-2 bg-green-500 animate-pulse shadow-[0_0_5px_#22c55e]" />
          UPLINK_ESTABLISHED
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 lg:h-[600px]">
        {/* Main Map Area - Spans 2 columns */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-2 h-full flex flex-col gap-4"
        >
          <div className="flex-1 bg-card border border-white/5 relative group">
            <PublisherMap />
          </div>
          
          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-4 h-32">
             <StatBox label="PEERS" value="842" sub="+12% / 24h" />
             <StatBox label="DATA_IN" value="4.2 GB" sub="Encrypted" />
             <StatBox label="REWARDS" value="12.5 KNDL" sub="Pending" />
          </div>
        </motion.div>

        {/* Right Sidebar - Score */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="h-full"
        >
          <KindleScore />
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Bottom Left - ZK Generator */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5, delay: 0.4 }}
           className="h-full"
        >
          <LocationProofGenerator />
        </motion.div>

        {/* Recent Activity Log */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5, delay: 0.5 }}
           className="lg:col-span-2 bg-card border border-primary/20 p-0 relative overflow-hidden h-full flex flex-col"
        >
           <div className="absolute top-0 right-0 p-4 opacity-10 font-display text-6xl font-bold text-white pointer-events-none">LOGS</div>
           <div className="bg-black/40 p-4 border-b border-white/5 flex justify-between items-center">
             <h3 className="font-display font-bold text-lg uppercase tracking-wider text-cyan-400">System Activity</h3>
             <div className="flex gap-1">
               <div className="w-2 h-2 bg-red-500 rounded-full" />
               <div className="w-2 h-2 bg-yellow-500 rounded-full" />
               <div className="w-2 h-2 bg-green-500 rounded-full" />
             </div>
           </div>
           
           <div className="p-4 space-y-2 font-mono text-sm overflow-y-auto flex-1 max-h-[300px]">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-white/5 border-l-2 border-transparent hover:border-primary hover:bg-white/10 transition-all group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="text-muted-foreground text-xs">14:02:{10+i}</div>
                  <div>
                    <div className="text-foreground group-hover:text-white transition-colors">Encrypted shard received <span className="text-primary">#928{i}</span></div>
                    <div className="text-xs text-muted-foreground uppercase">From Node K-29{i}1</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-sm">+0.0{i} KNDL</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function StatBox({ label, value, sub }: { label: string, value: string, sub: string }) {
  return (
    <div className="bg-black/40 border border-white/10 p-4 flex flex-col justify-center relative overflow-hidden group hover:border-primary/50 transition-colors">
      <div className="absolute top-0 right-0 w-8 h-8 bg-white/5 -mr-4 -mt-4 rotate-45 group-hover:bg-primary/20 transition-colors" />
      <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-1">{label}</span>
      <span className="font-display font-bold text-2xl text-white">{value}</span>
      <span className="font-mono text-xs text-cyan-500">{sub}</span>
    </div>
  )
}