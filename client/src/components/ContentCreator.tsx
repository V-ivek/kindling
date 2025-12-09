import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Upload, MapPin, Loader2, CheckCircle2, AlertTriangle, Radio } from "lucide-react";

const formSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  tags: z.string(),
});

export function ContentCreator() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      tags: "",
    },
  });

  function handleVerify() {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsVerified(true);
      toast({
        title: "LOCATION_LOCK_ESTABLISHED",
        description: "Cryptographic anchor set to current zone.",
      });
    }, 1500);
  }

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!isVerified) {
      toast({
        variant: "destructive",
        title: "ACCESS_DENIED",
        description: "Location proof required for signal broadcast.",
      });
      return;
    }

    setIsSubmitting(true);
    // Simulate IPFS upload and chain tx
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "SIGNAL_BROADCAST_SUCCESS",
        description: "Content encrypted and distributed to the mesh.",
      });
      form.reset();
      setIsVerified(false);
    }, 2000);
  }

  return (
    <Card className="bg-card border-primary/20 clip-corner relative overflow-hidden shadow-[0_0_30px_rgba(255,95,31,0.05)]">
      <div className="absolute top-0 right-0 w-20 h-20 bg-primary/10 blur-xl pointer-events-none" />
      
      <CardHeader className="bg-black/20 border-b border-white/5">
        <CardTitle className="font-display uppercase tracking-wider text-2xl">Broadcast Signal</CardTitle>
        <CardDescription className="font-mono text-cyan-500/70">
          Drop encrypted content at your current coordinates
        </CardDescription>
      </CardHeader>
      
      <CardContent className="pt-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Signal Header</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="e.g. DATA_DROP_01" 
                      {...field} 
                      className="bg-black/40 border-white/10 rounded-none focus:border-primary font-mono" 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Payload</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Enter encrypted message..." 
                      className="min-h-[150px] bg-black/40 border-white/10 rounded-none focus:border-primary font-mono text-sm" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="p-4 bg-primary/5 border border-primary/20 flex items-center justify-between relative overflow-hidden group">
              <div className="absolute inset-0 bg-scanlines opacity-10 pointer-events-none" />
              
              <div className="flex items-center gap-4 relative z-10">
                <div className="p-3 bg-primary/10 text-primary border border-primary/20">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold font-display uppercase tracking-wide text-foreground">Geo-Lock Required</div>
                  <div className="text-[10px] font-mono text-muted-foreground uppercase">Anchor content to Sector 7</div>
                </div>
              </div>
              
              <Button 
                type="button" 
                variant="outline"
                size="sm"
                onClick={handleVerify}
                disabled={isVerifying || isVerified}
                className={isVerified 
                  ? "bg-green-500/20 text-green-500 border-green-500/50 hover:bg-green-500/30 rounded-none font-mono text-xs uppercase" 
                  : "bg-transparent border-primary/50 text-primary hover:bg-primary/10 rounded-none font-mono text-xs uppercase"
                }
              >
                {isVerifying ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : isVerified ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    LOCKED
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-3 h-3 mr-2" />
                    VERIFY
                  </>
                )}
              </Button>
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 bg-primary hover:bg-primary/90 text-black font-display tracking-widest uppercase text-lg clip-corner relative overflow-hidden group" 
              disabled={isSubmitting}
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 transform skew-y-12" />
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  ENCRYPTING...
                </>
              ) : (
                <>
                  <Radio className="w-5 h-5 mr-2" />
                  INITIATE_UPLOAD (0.1 KNDL)
                </>
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}