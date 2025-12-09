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
import { Upload, MapPin, Loader2, CheckCircle2 } from "lucide-react";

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
        title: "Location Verified",
        description: "ZK-Proof generated successfully. Your content is now anchored to Zone 8291.",
      });
    }, 1500);
  }

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!isVerified) {
      toast({
        variant: "destructive",
        title: "Location Verification Required",
        description: "Please verify your location before publishing.",
      });
      return;
    }

    setIsSubmitting(true);
    // Simulate IPFS upload and chain tx
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Content Published",
        description: "Your content has been encrypted, stored on IPFS, and indexed on Kindling.",
      });
      form.reset();
      setIsVerified(false);
    }, 2000);
  }

  return (
    <Card className="bg-card/50 backdrop-blur-sm border-white/10">
      <CardHeader>
        <CardTitle>Create Location-Aware Content</CardTitle>
        <CardDescription>Publish content visible to users in your area</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Hidden Cafe Menu" {...field} className="bg-background/50 border-white/10" />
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
                  <FormLabel>Content / Description</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Enter your content here..." 
                      className="min-h-[120px] bg-background/50 border-white/10" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="p-4 rounded-lg bg-primary/5 border border-primary/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded bg-primary/10 text-primary">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-medium">Location Proof Required</div>
                  <div className="text-xs text-muted-foreground">Content will be anchored to your current zone</div>
                </div>
              </div>
              <Button 
                type="button" 
                variant={isVerified ? "default" : "outline"} 
                size="sm"
                onClick={handleVerify}
                disabled={isVerifying || isVerified}
                className={isVerified ? "bg-green-600 hover:bg-green-700 text-white border-green-600" : ""}
              >
                {isVerifying ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : isVerified ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Verified
                  </>
                ) : (
                  "Verify Location"
                )}
              </Button>
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Publishing to Network...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Publish Content (0.1 KNDL)
                </>
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}