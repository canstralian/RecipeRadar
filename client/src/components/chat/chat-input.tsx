import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Square } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
  isLoading?: boolean;
  onStop?: () => void;
}

export function ChatInput({
  onSendMessage,
  disabled = false,
  isLoading = false,
  onStop,
}: ChatInputProps) {
  const [message, setMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  return (
    <div className="relative border-t border-border/50 bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80 p-6">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <form onSubmit={handleSubmit} className="flex gap-3 max-w-4xl mx-auto">
        <div className="relative flex-1">
          <Textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            disabled={disabled}
            className={cn(
              "min-h-[60px] max-h-[200px] resize-none pr-4 textarea-auto-resize",
              "bg-card/80 border-border/50 backdrop-blur-sm",
              "focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300",
              "placeholder:text-muted-foreground/70",
              "shadow-sm hover:shadow-md focus:shadow-lg"
            )}
          />
          <div className="absolute inset-0 rounded-md bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
        </div>
        <div className="flex flex-col gap-2">
          {isLoading && onStop ? (
            <Button
              type="button"
              onClick={onStop}
              variant="outline"
              size="icon"
              className={cn(
                "h-[60px] w-[60px] transition-all duration-200",
                "hover:bg-destructive hover:text-destructive-foreground",
                "shadow-sm hover:shadow-md glow-effect"
              )}
            >
              <Square className="h-5 w-5" />
            </Button>
          ) : (
            <Button
              type="submit"
              disabled={disabled || !message.trim()}
              size="icon"
              className={cn(
                "h-[60px] w-[60px] transition-all duration-300",
                "bg-gradient-to-br from-primary to-primary/80",
                "hover:from-primary/90 hover:to-primary/70",
                "shadow-lg hover:shadow-xl disabled:opacity-50",
                "glow-effect hover-lift"
              )}
            >
              <Send className="h-5 w-5" />
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}