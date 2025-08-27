import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { ChatSession, Message } from "@shared/schema";

export function useChatSessions() {
  return useQuery({
    queryKey: ["/api/sessions"],
    queryFn: async () => {
      const response = await fetch("/api/sessions");
      if (!response.ok) {
        throw new Error("Failed to fetch chat sessions");
      }
      return response.json() as Promise<ChatSession[]>;
    },
  });
}

export function useMessages(sessionId?: string) {
  return useQuery({
    queryKey: ["/api/sessions", sessionId, "messages"],
    queryFn: async () => {
      if (!sessionId) return [];
      const response = await fetch(`/api/sessions/${sessionId}/messages`);
      if (!response.ok) {
        throw new Error("Failed to fetch messages");
      }
      return response.json() as Promise<Message[]>;
    },
    enabled: !!sessionId,
  });
}

export function useSendMessage() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: async ({ sessionId, content }: { sessionId: string; content: string }) => {
      const response = await apiRequest("POST", `/api/sessions/${sessionId}/messages`, {
        content,
      });
      return response.json();
    },
    onSuccess: (data, variables) => {
      // Invalidate and refetch messages for this session
      queryClient.invalidateQueries({
        queryKey: ["/api/sessions", variables.sessionId, "messages"],
      });
      
      // Update the session list to reflect latest activity
      queryClient.invalidateQueries({
        queryKey: ["/api/sessions"],
      });
    },
    onError: (error) => {
      console.error("Error sending message:", error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  return {
    sendMessage: (sessionId: string, content: string) => 
      mutation.mutate({ sessionId, content }),
    isPending: mutation.isPending,
  };
}
