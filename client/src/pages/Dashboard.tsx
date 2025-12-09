import { PublisherMap } from "@/components/PublisherMap";
import { KindleScore } from "@/components/KindleScore";
import { LocationProofGenerator } from "@/components/LocationProofGenerator";
import { motion } from "framer-motion";

export default function Dashboard() {
  return (
    <div className="container mx-auto px-4 py-24 space-y-8">
      <div className="flex flex-col md:flex-row items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2">Publisher Dashboard</h1>
          <p className="text-muted-foreground">Manage your node, verify location, and monitor network performance.</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-mono bg-primary/10 text-primary px-3 py-1 rounded border border-primary/20">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          Node Online: v1.0.4
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 h-[500px]">
        {/* Main Map Area - Spans 2 columns */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-2 h-full"
        >
          <PublisherMap />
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
        >
          <LocationProofGenerator />
        </motion.div>

        {/* Stats / Info */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5, delay: 0.5 }}
           className="lg:col-span-2 bg-card/50 backdrop-blur-sm border border-white/10 rounded-lg p-6"
        >
          <h3 className="font-display font-bold text-lg mb-4">Recent Network Activity</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-blue-500/20 flex items-center justify-center text-blue-400 font-mono text-xs">TX</div>
                  <div>
                    <div className="text-sm font-medium">Content Published</div>
                    <div className="text-xs text-muted-foreground">QmHash...829a • 2 mins ago</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-mono text-primary">+0.5 KNDL</div>
                  <div className="text-xs text-muted-foreground">Reward</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}