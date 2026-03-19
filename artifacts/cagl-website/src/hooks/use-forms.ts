import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

// Dummy mutation hook to simulate backend contact form submission
export function useContactForm() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: Record<string, string>) => {
      // Simulate network latency
      await new Promise(resolve => setTimeout(resolve, 1500));
      if (!data.email || !data.name) {
        throw new Error("Missing required fields");
      }
      return { success: true, message: "Message sent successfully." };
    },
    onSuccess: () => {
      toast({
        title: "Message Sent",
        description: "Thank you for reaching out to CAGL Global. We will respond shortly.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "There was a problem sending your message. Please try again.",
        variant: "destructive",
      });
    }
  });
}

// Dummy mutation hook to simulate newsletter subscription
export function useNewsletter() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (email: string) => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      if (!email.includes('@')) throw new Error("Invalid email");
      return { success: true };
    },
    onSuccess: () => {
      toast({
        title: "Subscribed",
        description: "You have been added to our corporate newsletter.",
      });
    }
  });
}
