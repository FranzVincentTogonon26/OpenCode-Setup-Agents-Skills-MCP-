"use client";

import { ReactNode } from "react";
import { Card } from "@/components/ui/card";

interface BriefSectionProps {
  title: string;
  children: ReactNode;
}

export function BriefSection({ title, children }: BriefSectionProps) {
  return (
    <Card className="paper-card overflow-hidden rounded-xl">
      <div className="px-5 py-4 border-b border-border/40">
        <h3 className="font-display text-lg font-bold tracking-tight">
          {title}
        </h3>
      </div>
      <div className="px-5 py-4">
        {children}
      </div>
    </Card>
  );
}
