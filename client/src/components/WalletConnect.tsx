import { useState } from "react";
import { Wallet, Loader2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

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
        className="font-mono text-xs bg-black/40 border-primary/50 text-primary hover:bg-primary/20 clip-corner h-9"
        onClick={() => {
          setIsConnected(false);
          setAddress("");
        }}
      >
        <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse shadow-[0_0_8px_#22c55e]" />
        {address.slice(0, 6)}...{address.slice(-4)}
      </Button>
    );
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="gap-2 font-display tracking-wider bg-primary text-black hover:bg-primary/80 clip-corner h-9 text-sm">
          <Zap className="w-4 h-4" />
          Jack In
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-card border-primary/20 p-0 overflow-hidden clip-corner">
        <DialogHeader className="p-6 bg-black/20 border-b border-white/5">
          <DialogTitle className="font-display text-2xl uppercase tracking-widest text-primary flex items-center gap-2">
            <Wallet className="w-5 h-5" />
            Select Interface
          </DialogTitle>
        </DialogHeader>
        <div className="grid gap-3 p-6">
          {["Polkadot.js", "Talisman", "SubWallet"].map((wallet, index) => (
            <button
              key={wallet}
              onClick={handleConnect}
              disabled={isConnecting}
              className="flex items-center justify-between p-4 bg-black/40 border border-white/10 hover:border-primary/50 hover:bg-primary/5 transition-all group clip-corner relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-scanlines opacity-10 pointer-events-none" />
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-10 h-10 bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors border border-white/5">
                  <Wallet className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
                </div>
                <div className="text-left">
                  <div className="font-display font-bold text-lg group-hover:text-primary transition-colors tracking-wide uppercase">{wallet}</div>
                  <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Substrate Extension</div>
                </div>
              </div>
              {isConnecting ? (
                <Loader2 className="w-4 h-4 animate-spin text-primary relative z-10" />
              ) : (
                <div className="w-2 h-2 bg-white/20 group-hover:bg-primary transition-colors shadow-[0_0_5px_currentColor] relative z-10" />
              )}
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}