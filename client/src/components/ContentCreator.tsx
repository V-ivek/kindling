import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Loader2, CheckCircle2, AlertTriangle, Radio } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { insertContentSchema, precisionLevels, type InsertContent } from "@shared/schema";

const formSchema = insertContentSchema.pick({
  title: true,
  body: true,
  precision: true,
});

type ContentFormValues = Pick<InsertContent, "title" | "body" | "precision">;

const precisionLabels: Record<(typeof precisionLevels)[number], string> = {
  exact: "EXACT (0-10m)",
  precise: "PRECISE (10-100m)",
  local: "LOCAL (100m-1km)",
  regional: "REGIONAL (1-10km)",
};

export function ContentCreator() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [locationProof, setLocationProof] = useState<string | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        () => {
          // Fallback to San Francisco
          setLocation({
            latitude: 37.7749,
            longitude: -122.4194,
          });
        }
      );
    } else {
      setLocation({
        latitude: 37.7749,
        longitude: -122.4194,
      });
    }
  }, []);

  const form = useForm<ContentFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      body: "",
      precision: "local",
    },
  });

  const createContentMutation = useMutation({
    mutationFn: async (values: ContentFormValues) => {
      if (!location) throw new Error("Location not available");
      
      const response = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: values.title,
          body: values.body,
          latitude: location.latitude,
          longitude: location.longitude,
          precision: values.precision,
          locationProof: locationProof,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create content");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["content"] });
      toast({
        title: "SIGNAL_BROADCAST_SUCCESS",
        description: "Content encrypted and distributed to the mesh.",
      });
      form.reset();
      setIsVerified(false);
      setLocationProof(null);
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "BROADCAST_FAILED",
        description: "Unable to distribute content. Check network connection.",
      });
    },
  });

  function handleVerify() {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsVerified(true);
      const mockProof = "0x" + Array(64).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join("");
      setLocationProof(mockProof);
      toast({
        title: "LOCATION_LOCK_ESTABLISHED",
        description: "Cryptographic anchor set to current zone.",
      });
    }, 1500);
  }

  function onSubmit(values: ContentFormValues) {
    if (!isVerified) {
      toast({
        variant: "destructive",
        title: "ACCESS_DENIED",
        description: "Location proof required for signal broadcast.",
      });
      return;
    }

    createContentMutation.mutate(values);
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
                      data-testid="input-title"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="body"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Payload</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Enter encrypted message..." 
                      className="min-h-[150px] bg-black/40 border-white/10 rounded-none focus:border-primary font-mono text-sm" 
                      {...field}
                      data-testid="input-body"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="precision"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Masking Precision</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-black/40 border-white/10 rounded-none font-mono">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-card border-primary/30 rounded-none">
                      {precisionLevels.map((level) => (
                        <SelectItem key={level} value={level} className="font-mono text-xs">
                          {precisionLabels[level]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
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
                  <div className="text-[10px] font-mono text-muted-foreground uppercase">
                    {location ? `Lat: ${location.latitude.toFixed(4)}, Lng: ${location.longitude.toFixed(4)}` : "Acquiring location..."}
                  </div>
                </div>
              </div>
              
              <Button 
                type="button" 
                variant="outline"
                size="sm"
                onClick={handleVerify}
                disabled={isVerifying || isVerified || !location}
                className={isVerified 
                  ? "bg-green-500/20 text-green-500 border-green-500/50 hover:bg-green-500/30 rounded-none font-mono text-xs uppercase" 
                  : "bg-transparent border-primary/50 text-primary hover:bg-primary/10 rounded-none font-mono text-xs uppercase"
                }
                data-testid="button-verify"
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
              disabled={createContentMutation.isPending}
              data-testid="button-submit"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 transform skew-y-12" />
              {createContentMutation.isPending ? (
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