import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, Copy, FileCode } from "lucide-react";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  language: string;
}

export function CodeBlock({ code, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy code:", err);
    }
  };

  return (
    <div className="relative group code-block my-6 rounded-lg overflow-hidden shadow-lg border border-border/50">
      <div className="flex items-center justify-between bg-gradient-to-r from-muted/80 to-muted/60 px-4 py-3 border-b border-border/50 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <FileCode className="h-4 w-4 text-primary/70" />
          <span className="text-sm font-medium text-foreground/90 capitalize">
            {language}
          </span>
        </div>
        <Button
          onClick={copyToClipboard}
          variant="ghost"
          size="sm"
          className={cn(
            "copy-btn h-8 w-8 p-0 transition-all duration-200",
            "hover:bg-background/50 hover:scale-105",
            copied ? "text-green-500" : "text-muted-foreground hover:text-foreground"
          )}
        >
          {copied ? (
            <Check className="h-4 w-4" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </Button>
      </div>
      <div className="syntax-highlight relative">
        <div className="absolute inset-0 bg-gradient-to-br from-background/5 to-transparent pointer-events-none" />
        <pre className="p-5 overflow-x-auto text-sm leading-relaxed">
          <code className="font-mono text-muted-foreground">{code}</code>
        </pre>
      </div>
    </div>
  );
}