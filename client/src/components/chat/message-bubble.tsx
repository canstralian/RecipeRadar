import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import CodeBlock from "./code-block";
import type { Message } from "@shared/schema";
import { ThumbsUp, ThumbsDown, Copy, User } from "lucide-react";

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const { toast } = useToast();
  const [feedbackGiven, setFeedbackGiven] = useState<'up' | 'down' | null>(null);

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      toast({
        title: "Copied to clipboard",
        description: "Message content copied successfully",
      });
    } catch (error) {
      toast({
        title: "Failed to copy",
        description: "Could not copy message content",
        variant: "destructive",
      });
    }
  };

  const handleFeedback = (type: 'up' | 'down') => {
    setFeedbackGiven(type);
    toast({
      title: "Feedback received",
      description: `Thanks for your ${type === 'up' ? 'positive' : 'negative'} feedback`,
    });
  };

  const parseContent = (content: string) => {
    const parts: Array<{ type: 'text' | 'code'; content: string; language?: string }> = [];
    const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g;
    let lastIndex = 0;
    let match;

    while ((match = codeBlockRegex.exec(content)) !== null) {
      // Add text before code block
      if (match.index > lastIndex) {
        const textContent = content.slice(lastIndex, match.index);
        if (textContent.trim()) {
          parts.push({ type: 'text', content: textContent });
        }
      }

      // Add code block
      const language = match[1] || 'text';
      const codeContent = match[2];
      parts.push({ type: 'code', content: codeContent, language });

      lastIndex = match.index + match[0].length;
    }

    // Add remaining text
    if (lastIndex < content.length) {
      const textContent = content.slice(lastIndex);
      if (textContent.trim()) {
        parts.push({ type: 'text', content: textContent });
      }
    }

    return parts.length > 0 ? parts : [{ type: 'text', content }];
  };

  const renderTextContent = (text: string) => {
    return text.split('\n').map((line, index) => (
      <span key={index}>
        {line}
        {index < text.split('\n').length - 1 && <br />}
      </span>
    ));
  };

  if (message.role === 'user') {
    return (
      <div className="flex justify-end" data-testid={`message-user-${message.id}`}>
        <div className="max-w-3xl">
          <div className="bg-primary text-primary-foreground rounded-2xl px-6 py-4">
            <p className="text-sm leading-relaxed">
              {renderTextContent(message.content)}
            </p>
          </div>
          <div className="flex items-center justify-end space-x-2 mt-2">
            <span className="text-xs text-muted-foreground">
              {formatTime(new Date(message.createdAt))}
            </span>
            <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"/>
            </svg>
          </div>
        </div>
      </div>
    );
  }

  const contentParts = parseContent(message.content);

  return (
    <div className="flex justify-start" data-testid={`message-assistant-${message.id}`}>
      <div className="max-w-4xl w-full">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
            <svg className="w-4 h-4 text-primary-foreground" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"/>
              <path d="M9.5 9a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0zm5 0a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0zm-6.5 5s1.5 2 4 2 4-2 4-2"/>
            </svg>
          </div>
          <div className="flex-1">
            <div className="bg-card border border-border rounded-2xl px-6 py-5">
              <div className="prose prose-invert max-w-none">
                {contentParts.map((part, index) => (
                  <div key={index}>
                    {part.type === 'text' ? (
                      <div className="text-sm leading-relaxed text-foreground whitespace-pre-wrap">
                        {renderTextContent(part.content)}
                      </div>
                    ) : (
                      <CodeBlock
                        code={part.content}
                        language={part.language || 'text'}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-2 mt-2">
              <span className="text-xs text-muted-foreground">
                {formatTime(new Date(message.createdAt))}
              </span>
              <div className="flex items-center space-x-1">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`h-6 w-6 p-0 ${feedbackGiven === 'up' ? 'text-green-500' : 'text-muted-foreground hover:text-foreground'}`}
                  onClick={() => handleFeedback('up')}
                  data-testid={`button-thumbs-up-${message.id}`}
                >
                  <ThumbsUp className="w-3 h-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`h-6 w-6 p-0 ${feedbackGiven === 'down' ? 'text-red-500' : 'text-muted-foreground hover:text-foreground'}`}
                  onClick={() => handleFeedback('down')}
                  data-testid={`button-thumbs-down-${message.id}`}
                >
                  <ThumbsDown className="w-3 h-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground"
                  onClick={handleCopy}
                  data-testid={`button-copy-${message.id}`}
                >
                  <Copy className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
