import { ContentCreator } from "@/components/ContentCreator";
import { motion } from "framer-motion";

export default function Publish() {
  return (
    <div className="container mx-auto px-4 py-24 min-h-screen flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-display font-bold mb-2">Publish to Network</h1>
          <p className="text-muted-foreground">Share content securely with your local community.</p>
        </div>
        
        <ContentCreator />
      </motion.div>
    </div>
  );
}