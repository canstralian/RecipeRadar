import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { ChatSession } from "@shared/schema";
import { Plus, Menu, Settings, User, MoreHorizontal } from "lucide-react";

interface SidebarProps {
  expanded: boolean;
  onToggle: () => void;
  sessions: ChatSession[];
  currentSessionId?: string;
  isLoading: boolean;
}

export default function Sidebar({ expanded, onToggle, sessions, currentSessionId, isLoading }: SidebarProps) {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createSessionMutation = useMutation({
    mutationFn: async (title: string) => {
      const response = await apiRequest("POST", "/api/sessions", { title });
      return response.json();
    },
    onSuccess: (newSession) => {
      queryClient.invalidateQueries({ queryKey: ["/api/sessions"] });
      setLocation(`/chat/${newSession.id}`);
      toast({
        title: "New chat created",
        description: "Started a new conversation",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to create new chat",
        variant: "destructive",
      });
    },
  });

  const handleNewChat = () => {
    const title = "New Chat";
    createSessionMutation.mutate(title);
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    if (diffInHours < 48) return "Yesterday";
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} days ago`;
    
    return `${Math.floor(diffInDays / 7)} week${Math.floor(diffInDays / 7) > 1 ? 's' : ''} ago`;
  };

  return (
    <div 
      className={`${
        expanded ? 'w-80' : 'w-16'
      } transition-all duration-300 bg-card border-r border-border flex flex-col`}
      data-testid="chat-sidebar"
    >
      {/* Sidebar Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          {expanded && (
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-primary-foreground" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"/>
                  <path d="M9.5 9a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0zm5 0a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0zm-6.5 5s1.5 2 4 2 4-2 4-2"/>
                </svg>
              </div>
              <div>
                <h1 className="text-sm font-semibold text-foreground">Claude Assistant</h1>
                <p className="text-xs text-muted-foreground">Engineering Chat</p>
              </div>
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className="w-8 h-8 p-0"
            data-testid="button-toggle-sidebar"
          >
            <Menu className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* New Chat Button */}
      {expanded && (
        <div className="p-4">
          <Button
            onClick={handleNewChat}
            disabled={createSessionMutation.isPending}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            data-testid="button-new-chat"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Chat
          </Button>
        </div>
      )}

      {/* Chat Sessions */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-2">
        {expanded && (
          <div className="space-y-1">
            {isLoading ? (
              <div className="p-3 text-sm text-muted-foreground">Loading sessions...</div>
            ) : sessions.length === 0 ? (
              <div className="p-3 text-sm text-muted-foreground">No chat sessions yet</div>
            ) : (
              sessions.map((session) => (
                <div key={session.id} className="group">
                  <Link href={`/chat/${session.id}`}>
                    <button
                      className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors text-sm ${
                        currentSessionId === session.id
                          ? 'bg-secondary'
                          : 'hover:bg-secondary'
                      }`}
                      data-testid={`session-${session.id}`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-foreground truncate">
                            {session.title}
                          </div>
                          <div className="text-xs text-muted-foreground mt-0.5">
                            {formatTimeAgo(new Date(session.updatedAt))}
                          </div>
                        </div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="w-6 h-6 p-0"
                            data-testid={`button-session-options-${session.id}`}
                          >
                            <MoreHorizontal className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </button>
                  </Link>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Sidebar Footer */}
      {expanded && (
        <div className="p-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="text-sm">
                <div className="font-medium text-foreground">Developer</div>
                <div className="text-xs text-muted-foreground">Online</div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="w-8 h-8 p-0"
              data-testid="button-settings"
            >
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
