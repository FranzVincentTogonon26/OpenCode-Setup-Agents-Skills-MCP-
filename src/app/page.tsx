"use client";

import { useState } from "react";
import { experimental_useObject as useObject } from "@ai-sdk/react";
import type { ProjectBrief as ProjectBriefType } from "@/lib/types";
import { briefSchema } from "@/lib/schema";
import { IdeaInput } from "@/components/IdeaInput";
import { ProjectBrief } from "@/components/ProjectBrief";
import { Skeleton } from "@/components/ui/skeleton";
import { Lightbulb, Sparkles } from "lucide-react";

export default function Home() {
  const [brief, setBrief] = useState<ProjectBriefType | null>(null);
  const {
    object,
    submit,
    isLoading,
    error: streamError,
  } = useObject({
    api: "/api/generate-brief",
    schema: briefSchema,
    onFinish({ object: finalObject }) {
      if (finalObject) {
        setBrief(finalObject as unknown as ProjectBriefType);
      }
    },
  });

  const handleGenerate = (idea: string) => {
    setBrief(null);
    submit(idea);
  };

  const isStreaming = isLoading && !brief;
  const error =
    streamError instanceof Error
      ? streamError.message
      : streamError
        ? String(streamError)
        : null;

  return (
    <main className="planner-bg min-h-screen flex-1">
      <div className="flex flex-col lg:flex-row min-h-screen">
        <aside className="sidebar-panel w-full lg:w-[440px] xl:w-[480px] shrink-0 border-b lg:border-b-0 lg:border-r border-border/50">
          <div className="flex flex-col lg:sticky lg:top-0 lg:h-screen p-6 lg:p-8">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="size-2 rounded-full bg-primary animate-pulse-glow" />
                <p className="micro-label text-primary/80 tracking-[0.2em]">
                  AI Project Planner
                </p>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-[1.1]">
                Turn an idea into
                <br />
                <span className="text-primary">a buildable plan</span>
              </h2>
              <p className="text-muted-foreground text-sm mt-3 leading-relaxed max-w-sm">
                Describe your app idea below and get a structured, editable project
                brief with tech stack, data model, and build phases.
              </p>
            </div>

            <div className="flex-1">
              <IdeaInput onGenerate={handleGenerate} loading={isStreaming} />
            </div>

            <div className="mt-6 pt-6 border-t border-border/40">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Structured project briefs</span>
                <span className="flex items-center gap-1.5">
                  <Sparkles className="size-3" />
                  AI-powered
                </span>
              </div>
            </div>
          </div>
        </aside>

        <div className="flex-1 min-w-0 overflow-y-auto bg-[var(--card)]/40">
          <div className="max-w-3xl mx-auto px-8 lg:px-12 py-10 lg:py-16">
            {error && (
              <div className="mb-8 p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-sm">
                {error}
              </div>
            )}

            {!isLoading && !brief && !object && !error && (
              <EmptyState />
            )}

            {isStreaming && !object && (
              <div className="space-y-8">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <span className="relative flex size-3">
                    <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-primary/40" />
                    <span className="relative inline-flex size-3 rounded-full bg-primary" />
                  </span>
                  <span className="text-sm font-mono tracking-wide">Generating your brief</span>
                  <span className="flex gap-1">
                    <span className="size-1.5 rounded-full bg-primary/60 animate-typing-dot" style={{ animationDelay: '0ms' }} />
                    <span className="size-1.5 rounded-full bg-primary/60 animate-typing-dot" style={{ animationDelay: '200ms' }} />
                    <span className="size-1.5 rounded-full bg-primary/60 animate-typing-dot" style={{ animationDelay: '400ms' }} />
                  </span>
                </div>

                <div className="grid gap-8 lg:grid-cols-2">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="paper-card rounded-xl p-5 space-y-3">
                      <Skeleton className="h-5 w-32 shimmer" />
                      <Skeleton className="h-4 w-full shimmer" />
                      <Skeleton className="h-4 w-3/4 shimmer" />
                      <Skeleton className="h-4 w-1/2 shimmer" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(brief || object) && (
              <div className="animate-fade-up">
                <ProjectBrief
                  brief={(brief ?? object) as unknown as ProjectBriefType}
                  onUpdate={setBrief}
                  loading={isStreaming}
                  streaming={!!object && !brief}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="relative mb-10">
        <div className="size-28 rounded-full bg-primary/5 flex items-center justify-center ring-1 ring-primary/10 animate-float">
          <Lightbulb className="size-12 text-primary/50" />
        </div>
        <span className="absolute -top-1 -right-1 size-4 rounded-full bg-accent/20 animate-float-delayed" />
        <span className="absolute -bottom-2 -left-2 size-3 rounded-full bg-primary/15 animate-float" style={{ animationDelay: '1s' }} />
        <span className="absolute top-1/2 -right-8 size-2 rounded-full bg-primary/10 animate-float" style={{ animationDelay: '0.5s' }} />
        <span className="absolute top-1/3 -left-6 size-1.5 rounded-full bg-accent/20 animate-float" style={{ animationDelay: '1.5s' }} />
      </div>
      <h3 className="font-display text-2xl font-bold tracking-tight mb-2">
        Ready to plan
      </h3>
      <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
        Describe your app idea on the left, then generate a structured brief
        with tech stack, data model, and build phases.
      </p>
      <div className="flex items-center gap-3 mt-8">
        <span className="h-px w-8 bg-border" />
        <span className="text-[0.6rem] font-mono text-muted-foreground tracking-widest uppercase">
          Waiting for input
        </span>
        <span className="h-px w-8 bg-border" />
      </div>
    </div>
  );
}
