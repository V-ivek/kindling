import { useState } from "react";
import { Wallet, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { motion, AnimatePresence } from "framer-motion";

export function WalletConnect() {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [address, setAddress] = useState("");

  const handleConnect = () => {
    setIsConnecting(true);
    // Simulate connection delay
    setTimeout(() => {
      setIsConnecting(false);
      setIsConnected(true);
      setAddress("5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY"); // Alice address
    }, 1500);
  };

  if (isConnected) {
    return (
      <Button 
        variant="outline" 
        className="font-mono text-xs bg-primary/10 border-primary/20 text-primary hover:bg-primary/20"
        onClick={() => {
          setIsConnected(false);
          setAddress("");
        }}
      >
        <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
        {address.slice(0, 6)}...{address.slice(-4)}
      </Button>
    );
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="gap-2 font-medium">
          <Wallet className="w-4 h-4" />
          Connect Wallet
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-background border-white/10">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Connect Polkadot Wallet</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {["Polkadot.js", "Talisman", "SubWallet"].map((wallet, index) => (
            <button
              key={wallet}
              onClick={handleConnect}
              disabled={isConnecting}
              className="flex items-center justify-between p-4 rounded-lg border border-white/10 hover:border-primary/50 hover:bg-white/5 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-white/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Wallet className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
                </div>
                <div className="text-left">
                  <div className="font-medium group-hover:text-primary transition-colors">{wallet}</div>
                  <div className="text-xs text-muted-foreground">Polkadot Extension</div>
                </div>
              </div>
              {isConnecting ? (
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
              ) : (
                <div className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-primary transition-colors" />
              )}
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}