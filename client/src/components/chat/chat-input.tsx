import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Paperclip, Mic, Send } from "lucide-react";

interface ChatInputProps {
  onSendMessage: (content: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSendMessage, disabled = false }: ChatInputProps) {
  const [message, setMessage] = useState("");
  const [isComposing, setIsComposing] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      const newHeight = Math.min(textarea.scrollHeight, 200); // Max height of ~8 lines
      textarea.style.height = `${newHeight}px`;
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [message]);

  const handleSubmit = () => {
    if (message.trim() && !disabled && !isComposing) {
      onSendMessage(message.trim());
      setMessage("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && !isComposing) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const characterCount = message.length;
  const maxCharacters = 4000;

  return (
    <div className="bg-card border-t border-border p-4" data-testid="chat-input-container">
      <div className="max-w-4xl mx-auto">
        <div className="relative">
          <div className="bg-input border border-border rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-ring transition-all">
            <div className="flex items-end space-x-3">
              <div className="flex-1">
                <Textarea
                  ref={textareaRef}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onCompositionStart={() => setIsComposing(true)}
                  onCompositionEnd={() => setIsComposing(false)}
                  placeholder="Ask Claude about architecture, coding, debugging, or system design..."
                  className="min-h-[24px] max-h-[200px] bg-transparent border-0 resize-none focus-visible:ring-0 focus-visible:ring-offset-0 text-sm leading-relaxed p-0"
                  disabled={disabled}
                  rows={1}
                  data-testid="input-message"
                />
              </div>
              <div className="flex items-center space-x-2 flex-shrink-0">
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-8 h-8 p-0"
                  title="Attach File"
                  disabled={disabled}
                  data-testid="button-attach-file"
                >
                  <Paperclip className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-8 h-8 p-0"
                  title="Voice Input"
                  disabled={disabled}
                  data-testid="button-voice-input"
                >
                  <Mic className="w-4 h-4" />
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={!message.trim() || disabled || isComposing || characterCount > maxCharacters}
                  className="w-9 h-9 bg-primary hover:bg-primary/90 text-primary-foreground p-0"
                  data-testid="button-send-message"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
          
          {/* Input Footer */}
          <div className="flex items-center justify-between mt-2 px-1">
            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <span>
                Press <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">Enter</kbd> to send, <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">Shift+Enter</kbd> for new line
              </span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <span className={characterCount > maxCharacters ? 'text-destructive' : ''}>
                {characterCount}/{maxCharacters}
              </span>
              <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
              <span>Claude 4.1</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
