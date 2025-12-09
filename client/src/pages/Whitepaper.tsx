import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Whitepaper() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link href="/">
          <Button variant="ghost" className="mb-8 font-mono text-muted-foreground hover:text-primary pl-0">
            <ArrowLeft className="w-4 h-4 mr-2" />
            RETURN_TO_BASE
          </Button>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="border border-primary/20 bg-black/40 p-8 md:p-12 clip-corner relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500/5 rounded-tr-full" />
            
            <header className="mb-12 border-b border-white/10 pb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-3 h-3 bg-primary animate-pulse" />
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Technical Whitepaper v1.0</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4 uppercase tracking-wide">
                Kindling
              </h1>
              <p className="text-xl text-cyan-400 font-mono">A Privacy-Preserving Location-Aware Content Network</p>
            </header>

            <div className="prose prose-invert prose-p:font-sans prose-headings:font-display prose-headings:uppercase prose-headings:tracking-wide max-w-none">
              
              <h2>1. Abstract</h2>
              <p className="text-muted-foreground leading-relaxed">
                Kindling presents a novel decentralized content distribution network built on Kusama that combines location-aware publishing with privacy-preserving cryptographic protocols. The system introduces a unique "kindle" mechanism where users contribute computational and storage resources to earn the right to publish location-tagged content. Through the implementation of zero-knowledge proofs, publishers can share their approximate location with subscribers while maintaining precise location privacy.
              </p>

              <div className="my-8 p-6 bg-primary/5 border-l-2 border-primary">
                <h3 className="text-primary text-lg mt-0">Key Innovations</h3>
                <ul className="list-disc pl-4 space-y-2 text-sm font-mono text-foreground/80">
                  <li><strong>Kindle Scoring System:</strong> A novel proof-of-resource mechanism</li>
                  <li><strong>ZK-Location Protocol:</strong> Privacy-preserving location verification</li>
                  <li><strong>Directional Discovery:</strong> Compass-based content navigation</li>
                  <li><strong>Substrate Integration:</strong> Native Kusama parachain implementation</li>
                </ul>
              </div>

              <h2>2. Introduction</h2>
              <h3>2.1 Problem Statement</h3>
              <p>Current content distribution networks suffer from three fundamental limitations:</p>
              <ol className="text-muted-foreground">
                <li><strong>Centralized control</strong> over content distribution and monetization</li>
                <li><strong>Privacy violations</strong> through unrestricted location tracking</li>
                <li><strong>Lack of incentives</strong> for infrastructure contribution</li>
              </ol>

              <h3>2.2 Solution Overview</h3>
              <p className="text-muted-foreground">
                Kindling addresses these challenges through decentralized infrastructure powered by user-contributed resources, zero-knowledge location proofs ensuring privacy while enabling location-aware features, and cryptoeconomic incentives rewarding resource providers.
              </p>

              <h2>3. System Architecture</h2>
              
              <div className="bg-black/50 p-4 border border-white/10 font-mono text-xs overflow-x-auto my-6 text-cyan-500">
{`┌─────────────────────────────────────────────────────┐
│                   Kindling Network                  │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────┐ │
│  │   Identity   │  │   Content    │  │ Location │ │
│  │    Pallet    │  │    Pallet    │  │  Pallet  │ │
│  └──────────────┘  └──────────────┘  └──────────┘ │
│                                                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────┐ │
│  │   Resource   │  │      ZK      │  │   P2P    │ │
│  │  Verification│  │   Verifier   │  │   Mesh   │ │
│  └──────────────┘  └──────────────┘  └──────────┘ │
│                                                     │
└─────────────────────────────────────────────────────┘`}
              </div>

              <h3>3.1 Layer Architecture</h3>
              <ul className="text-muted-foreground">
                <li><strong>Layer 0 (Kusama Relay Chain):</strong> Provides shared security and cross-chain messages.</li>
                <li><strong>Layer 1 (Kindling Parachain):</strong> Custom Substrate runtime for state transitions and consensus.</li>
                <li><strong>Layer 2 (Application Layer):</strong> Content management system and location proof generation.</li>
              </ul>

              <h2>4. Cryptographic Protocols</h2>
              <h3>4.1 Zero-Knowledge Location Protocol</h3>
              <p className="text-muted-foreground">
                The ZK-SNARK circuit proves that a publisher's location <code>L</code> is within distance <code>d</code> from a reference point <code>R</code> without revealing <code>L</code>.
              </p>

              <div className="bg-black/50 p-4 border border-white/10 font-mono text-xs overflow-x-auto my-6 text-green-500">
{`// Circuit Constraints
C1: C = Hash(L || r)
C2: distance(L, R) ≤ d
C3: L ∈ ValidCoordinates`}
              </div>

              <h3>4.2 Directional Computation</h3>
              <p className="text-muted-foreground">
                To provide compass direction without revealing exact location, the system calculates a bearing with added Gaussian noise (±15 degrees).
              </p>

              <h2>5. Economic Model</h2>
              <p className="text-muted-foreground">
                The Kindle score <code>K</code> for a user determines their influence and reward share.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">
                <div className="p-4 bg-white/5 border border-white/10 text-center">
                  <div className="text-2xl font-display font-bold text-white">1.0</div>
                  <div className="text-xs font-mono text-muted-foreground uppercase">Storage Weight</div>
                </div>
                <div className="p-4 bg-white/5 border border-white/10 text-center">
                  <div className="text-2xl font-display font-bold text-primary">2.0</div>
                  <div className="text-xs font-mono text-muted-foreground uppercase">Compute Weight</div>
                </div>
                <div className="p-4 bg-white/5 border border-white/10 text-center">
                  <div className="text-2xl font-display font-bold text-white">0.5</div>
                  <div className="text-xs font-mono text-muted-foreground uppercase">Bandwidth Weight</div>
                </div>
                <div className="p-4 bg-white/5 border border-white/10 text-center">
                  <div className="text-2xl font-display font-bold text-white">0.3</div>
                  <div className="text-xs font-mono text-muted-foreground uppercase">Uptime Weight</div>
                </div>
              </div>

              <h2>6. Token Economics</h2>
              <p className="text-muted-foreground">
                <strong>Total Supply:</strong> 100,000,000 KNDL
              </p>
              <ul className="text-muted-foreground">
                <li><strong>Network Rewards:</strong> 40% (10 years linear vesting)</li>
                <li><strong>Team:</strong> 15% (4 years vesting)</li>
                <li><strong>Foundation:</strong> 20%</li>
                <li><strong>Community Sale:</strong> 15%</li>
                <li><strong>Ecosystem Fund:</strong> 10%</li>
              </ul>

              <div className="mt-12 pt-8 border-t border-white/10 flex justify-between items-center">
                <span className="font-mono text-xs text-muted-foreground">LAST_UPDATED: 2024-12-09</span>
                <span className="font-mono text-xs text-muted-foreground">HASH: 0x8f...2a9</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}