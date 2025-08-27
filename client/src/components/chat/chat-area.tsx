import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { useMessages, useSendMessage } from "@/hooks/use-chat";
import MessageBubble from "./message-bubble";
import ChatInput from "./chat-input";
import type { ChatSession } from "@shared/schema";
import { Download, Share, Trash2, Menu } from "lucide-react";

interface ChatAreaProps {
  session?: ChatSession;
  sidebarExpanded: boolean;
  onToggleSidebar: () => void;
}

export default function ChatArea({ session, sidebarExpanded, onToggleSidebar }: ChatAreaProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { messages, isLoading: messagesLoading } = useMessages(session?.id);
  const { sendMessage, isPending: isSending } = useSendMessage();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    if (!session) return;
    await sendMessage(session.id, content);
  };

  if (!session) {
    return (
      <div className="flex-1 flex flex-col">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"/>
                <path d="M9.5 9a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0zm5 0a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0zm-6.5 5s1.5 2 4 2 4-2 4-2"/>
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Welcome to Claude Assistant</h2>
            <p className="text-muted-foreground">
              Start a new conversation or select an existing chat to begin engineering discussions.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col" data-testid="chat-area">
      {/* Chat Header */}
      <div className="bg-card border-b border-border px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {!sidebarExpanded && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggleSidebar}
                className="w-8 h-8 p-0 md:hidden"
                data-testid="button-toggle-sidebar-mobile"
              >
                <Menu className="w-4 h-4" />
              </Button>
            )}
            <div>
              <h2 className="text-lg font-semibold text-foreground">{session.title}</h2>
              <div className="flex items-center space-x-4 mt-1">
                <span className="text-sm text-muted-foreground">Claude 4.1 Engineering Assistant</span>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Online</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              className="w-9 h-9 p-0"
              title="Export Chat"
              data-testid="button-export-chat"
            >
              <Download className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-9 h-9 p-0"
              title="Share Chat"
              data-testid="button-share-chat"
            >
              <Share className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-9 h-9 p-0"
              title="Clear Chat"
              data-testid="button-clear-chat"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-6 py-6 space-y-6">
        {messagesLoading ? (
          <div className="flex justify-center">
            <div className="text-sm text-muted-foreground">Loading messages...</div>
          </div>
        ) : messages?.length === 0 ? (
          <div className="flex justify-center">
            <div className="text-center max-w-md">
              <p className="text-muted-foreground">
                No messages yet. Start the conversation by asking Claude about architecture, coding, debugging, or system design.
              </p>
            </div>
          </div>
        ) : (
          messages?.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              data-testid={`message-${message.id}`}
            />
          ))
        )}
        
        {isSending && (
          <div className="flex justify-start">
            <div className="max-w-4xl w-full">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-primary-foreground" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="bg-card border border-border rounded-2xl px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                      </div>
                      <span className="text-sm text-muted-foreground">Claude is thinking...</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <ChatInput
        onSendMessage={handleSendMessage}
        disabled={isSending}
        data-testid="chat-input"
      />
    </div>
  );
}
