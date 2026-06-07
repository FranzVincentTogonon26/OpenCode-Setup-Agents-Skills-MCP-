"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles } from "lucide-react";

interface IdeaInputProps {
  onGenerate: (idea: string) => void;
  loading: boolean;
}

export function IdeaInput({ onGenerate, loading }: IdeaInputProps) {
  const [idea, setIdea] = useState("");

  const handleSubmit = () => {
    if (!idea.trim() || loading) return;
    onGenerate(idea.trim());
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      <div className="space-y-2">
        <label
          htmlFor="idea-input"
          className="micro-label text-muted-foreground block"
        >
          Describe your app idea
        </label>
        <Textarea
          id="idea-input"
          placeholder="e.g. A mobile-friendly app that helps indie hackers track their side project ideas, validate them with a simple scoring system, and generate a roadmap..."
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          className="min-h-[140px] resize-y"
          disabled={loading}
        />
      </div>
      <Button
        onClick={handleSubmit}
        disabled={!idea.trim() || loading}
        className="w-full command-strip text-primary-foreground border-0 hover:opacity-90 transition-all duration-300"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="mr-2 h-4 w-4" />
            Generate Brief
          </>
        )}
      </Button>
    </div>
  );
}
