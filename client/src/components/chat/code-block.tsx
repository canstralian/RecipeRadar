import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Copy, Check } from "lucide-react";

interface CodeBlockProps {
  code: string;
  language: string;
}

export default function CodeBlock({ code, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({
        title: "Code copied",
        description: "Code block copied to clipboard",
      });
    } catch (error) {
      toast({
        title: "Failed to copy",
        description: "Could not copy code to clipboard",
        variant: "destructive",
      });
    }
  };

  const getLanguageDisplayName = (lang: string) => {
    const languageMap: Record<string, string> = {
      'javascript': 'JavaScript',
      'typescript': 'TypeScript',
      'python': 'Python',
      'jsx': 'JSX',
      'tsx': 'TSX',
      'sql': 'SQL',
      'bash': 'Bash',
      'shell': 'Shell',
      'json': 'JSON',
      'yaml': 'YAML',
      'css': 'CSS',
      'html': 'HTML',
      'text': 'Text',
    };
    return languageMap[lang.toLowerCase()] || lang;
  };

  // Simple syntax highlighting for common languages
  const highlightCode = (code: string, language: string) => {
    const lang = language.toLowerCase();
    
    // For now, we'll use a simple regex-based highlighting
    // In a production app, you might want to use a library like Prism.js or highlight.js
    let highlighted = code;
    
    if (lang === 'javascript' || lang === 'typescript' || lang === 'jsx' || lang === 'tsx') {
      // Keywords
      highlighted = highlighted.replace(
        /\b(const|let|var|function|async|await|if|else|for|while|try|catch|finally|class|extends|import|export|from|default|return|throw|new|this|super|static|public|private|protected|interface|type|enum)\b/g,
        '<span class="text-purple-400">$1</span>'
      );
      
      // Strings
      highlighted = highlighted.replace(
        /(["'`])((?:\\.|(?!\1)[^\\])*?)\1/g,
        '<span class="text-green-400">$1$2$1</span>'
      );
      
      // Comments
      highlighted = highlighted.replace(
        /\/\*[\s\S]*?\*\/|\/\/.*$/gm,
        '<span class="text-gray-500">$&</span>'
      );
      
      // Numbers
      highlighted = highlighted.replace(
        /\b\d+\.?\d*\b/g,
        '<span class="text-orange-400">$&</span>'
      );
    } else if (lang === 'python') {
      // Python keywords
      highlighted = highlighted.replace(
        /\b(def|class|if|elif|else|for|while|try|except|finally|import|from|as|return|yield|async|await|with|lambda|and|or|not|in|is|None|True|False)\b/g,
        '<span class="text-purple-400">$1</span>'
      );
      
      // Strings
      highlighted = highlighted.replace(
        /(["']{1,3})((?:\\.|(?!\1)[^\\])*?)\1/g,
        '<span class="text-green-400">$1$2$1</span>'
      );
      
      // Comments
      highlighted = highlighted.replace(
        /#.*$/gm,
        '<span class="text-gray-500">$&</span>'
      );
    } else if (lang === 'sql') {
      // SQL keywords
      highlighted = highlighted.replace(
        /\b(SELECT|FROM|WHERE|JOIN|INNER|LEFT|RIGHT|OUTER|ON|GROUP|ORDER|BY|HAVING|CREATE|TABLE|INSERT|UPDATE|DELETE|ALTER|DROP|INDEX|PRIMARY|KEY|FOREIGN|REFERENCES|NOT|NULL|DEFAULT|UNIQUE|VARCHAR|TEXT|INTEGER|BOOLEAN|TIMESTAMP)\b/gi,
        '<span class="text-purple-400">$1</span>'
      );
      
      // Comments
      highlighted = highlighted.replace(
        /--.*$/gm,
        '<span class="text-gray-500">$&</span>'
      );
    }
    
    return highlighted;
  };

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-base font-semibold text-foreground">
          {getLanguageDisplayName(language)}
        </h4>
        <Button
          variant="secondary"
          size="sm"
          onClick={handleCopy}
          className="px-3 py-1.5 text-xs font-medium flex items-center space-x-1"
          data-testid="button-copy-code"
        >
          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? 'Copied!' : 'Copy'}</span>
        </Button>
      </div>
      <div className="bg-[hsl(222,14%,8%)] border border-[hsl(222,14%,20%)] rounded-lg overflow-hidden">
        <pre className="text-sm font-mono p-4 overflow-x-auto">
          <code 
            dangerouslySetInnerHTML={{ 
              __html: highlightCode(code, language) 
            }}
            className="text-gray-300"
          />
        </pre>
      </div>
    </div>
  );
}
