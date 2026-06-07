"use client";

import type { ProjectBrief as ProjectBriefType } from "@/lib/types";
import { BriefSection } from "./BriefSection";
import { EditableField } from "./EditableField";
import { DataModelDiagram } from "./DataModelDiagram";
import { CopyButton } from "./CopyButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Plus } from "lucide-react";

interface ProjectBriefProps {
  brief: ProjectBriefType;
  onUpdate: (updated: ProjectBriefType) => void;
  loading: boolean;
  streaming?: boolean;
}

function ListItemCard({
  index,
  value,
  onSave,
  onDelete,
  delay,
}: {
  index?: number;
  value: string;
  onSave: (v: string) => void;
  onDelete: () => void;
  delay?: string;
}) {
  return (
    <div className={`flex items-start gap-3 bg-background/30 rounded-xl border border-border/50 p-3 ${delay ?? ""}`}>
      {index !== undefined && (
        <Badge variant="outline" className="mt-0.5 shrink-0 font-mono text-[0.6rem] tracking-wider">
          {String(index + 1).padStart(2, "0")}
        </Badge>
      )}
      <div className="flex-1 min-w-0">
        <EditableField
          value={value}
          onSave={onSave}
          onDelete={onDelete}
          multiline
        />
      </div>
    </div>
  );
}

function ItemSkeleton() {
  return (
    <div className="flex items-start gap-3 bg-background/20 rounded-xl border border-border/30 p-3 animate-pulse">
      <div className="h-5 w-8 rounded bg-muted shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-4 w-3/4 rounded bg-muted" />
      </div>
    </div>
  );
}

export function ProjectBrief({
  brief,
  onUpdate,
  loading,
  streaming,
}: ProjectBriefProps) {
  const updateField = <K extends keyof ProjectBriefType>(
    key: K,
    value: ProjectBriefType[K],
  ) => {
    onUpdate({ ...brief, [key]: value });
  };

  const updateListItem = (
    key: "coreFeatures" | "techStack" | "pages" | "buildPhases" | "risks",
    index: number,
    value: string,
  ) => {
    const list = [...(brief[key] ?? [])];
    if (index >= 0 && index < list.length) {
      list[index] = value;
      updateField(key, list);
    }
  };

  const addListItem = (
    key: "coreFeatures" | "techStack" | "pages" | "buildPhases" | "risks",
  ) => {
    const list = [...(brief[key] ?? []), ""];
    updateField(key, list);
  };

  const removeListItem = (
    key: "coreFeatures" | "techStack" | "pages" | "buildPhases" | "risks",
    index: number,
  ) => {
    const list = [...(brief[key] ?? [])];
    list.splice(index, 1);
    updateField(key, list);
  };

  const safeArray = (arr: string[] | undefined | null): string[] => arr ?? [];

  const getDelay = (index: number) => {
    const delays = ["", "delay-100", "delay-200", "delay-300", "delay-400", "delay-500"];
    return delays[index] ?? "";
  };

  return (
    <div className="space-y-10">
      <div className="animate-scale-in flex items-start justify-between gap-4">
        <div>
          <p className="micro-label text-muted-foreground mb-2 flex items-center gap-2">
            Generated Brief
            {streaming && (
              <span className="flex gap-1">
                <span className="size-1.5 rounded-full bg-primary/60 animate-typing-dot" style={{ animationDelay: '0ms' }} />
                <span className="size-1.5 rounded-full bg-primary/60 animate-typing-dot" style={{ animationDelay: '200ms' }} />
                <span className="size-1.5 rounded-full bg-primary/60 animate-typing-dot" style={{ animationDelay: '400ms' }} />
              </span>
            )}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.1]">
            {brief.summary ? brief.summary.split(".")[0] : "Project Brief"}
          </h2>
        </div>
        {!streaming && <CopyButton text={brief.starterPrompt ?? ""} />}
      </div>

      <Separator className="editorial-rule!" />

      <div className="space-y-8">
        <div className={`animate-fade-up ${getDelay(0)}`}>
          <BriefSection title="App Summary">
            <EditableField
              value={brief.summary ?? ""}
              onSave={(v) => updateField("summary", v)}
            />
          </BriefSection>
        </div>

        <div className={`animate-fade-up ${getDelay(1)}`}>
          <BriefSection title="Target Users">
            <EditableField
              value={brief.targetUsers ?? ""}
              onSave={(v) => updateField("targetUsers", v)}
            />
          </BriefSection>
        </div>

        <div className={`animate-fade-up ${getDelay(2)}`}>
          <BriefSection title="Core Features">
            {loading && !brief.coreFeatures ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <ItemSkeleton key={i} />
                ))}
              </div>
            ) : safeArray(brief.coreFeatures).length > 0 ? (
              <div className="space-y-3">
                {safeArray(brief.coreFeatures).map((feature, i) => (
                  <ListItemCard
                    key={i}
                    index={i}
                    value={feature}
                    onSave={(v) => updateListItem("coreFeatures", i, v)}
                    onDelete={() => removeListItem("coreFeatures", i)}
                  />
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => addListItem("coreFeatures")}
                >
                  <Plus className="mr-1.5 h-3.5 w-3.5" />
                  Add Feature
                </Button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">—</p>
            )}
          </BriefSection>
        </div>

        <div className={`animate-fade-up ${getDelay(3)}`}>
          <BriefSection title="Recommended Tech Stack">
            {loading && !brief.techStack ? (
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-7 w-24 rounded-full bg-muted animate-pulse"
                  />
                ))}
              </div>
            ) : safeArray(brief.techStack).length > 0 ? (
              <div className="space-y-3">
                {safeArray(brief.techStack).map((tech, i) => (
                  <ListItemCard
                    key={i}
                    value={tech}
                    onSave={(v) => updateListItem("techStack", i, v)}
                    onDelete={() => removeListItem("techStack", i)}
                  />
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => addListItem("techStack")}
                >
                  <Plus className="mr-1.5 h-3.5 w-3.5" />
                  Add Technology
                </Button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">—</p>
            )}
          </BriefSection>
        </div>

        <div className={`animate-fade-up ${getDelay(4)}`}>
          <BriefSection title="Pages & Routes">
            {loading && !brief.pages ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <ItemSkeleton key={i} />
                ))}
              </div>
            ) : safeArray(brief.pages).length > 0 ? (
              <div className="space-y-3">
                {safeArray(brief.pages).map((page, i) => (
                  <ListItemCard
                    key={i}
                    value={page}
                    onSave={(v) => updateListItem("pages", i, v)}
                    onDelete={() => removeListItem("pages", i)}
                  />
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => addListItem("pages")}
                >
                  <Plus className="mr-1.5 h-3.5 w-3.5" />
                  Add Page
                </Button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">—</p>
            )}
          </BriefSection>
        </div>

        <div className={`animate-fade-up ${getDelay(5)}`}>
          <BriefSection title="Data Model">
            {loading && !brief.dataModel ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {Array.from({ length: 2 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-[180px] rounded-xl bg-muted animate-pulse"
                  />
                ))}
              </div>
            ) : brief.dataModel && brief.dataModel.length > 0 ? (
              <div className="space-y-4">
                <DataModelDiagram entities={brief.dataModel} />
                <div className="text-xs text-muted-foreground space-y-1">
                  {brief.dataModel.map((entity) => (
                    <p key={entity.name} className="font-mono">
                      <span className="text-primary">{entity.name}</span>
                      {" {"}
                      {entity.fields.join(", ")}
                      {"}"}
                    </p>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">—</p>
            )}
          </BriefSection>
        </div>

        <div className={`animate-fade-up ${getDelay(6)}`}>
          <BriefSection title="Build Phases">
            {loading && !brief.buildPhases ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <ItemSkeleton key={i} />
                ))}
              </div>
            ) : safeArray(brief.buildPhases).length > 0 ? (
              <div className="space-y-3">
                {safeArray(brief.buildPhases).map((phase, i) => (
                  <ListItemCard
                    key={i}
                    index={i}
                    value={phase}
                    onSave={(v) => updateListItem("buildPhases", i, v)}
                    onDelete={() => removeListItem("buildPhases", i)}
                  />
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => addListItem("buildPhases")}
                >
                  <Plus className="mr-1.5 h-3.5 w-3.5" />
                  Add Phase
                </Button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">—</p>
            )}
          </BriefSection>
        </div>

        <div className={`animate-fade-up ${getDelay(7)}`}>
          <BriefSection title="Risks & Edge Cases">
            {loading && !brief.risks ? (
              <div className="space-y-3">
                {Array.from({ length: 2 }).map((_, i) => (
                  <ItemSkeleton key={i} />
                ))}
              </div>
            ) : safeArray(brief.risks).length > 0 ? (
              <div className="space-y-3">
                {safeArray(brief.risks).map((risk, i) => (
                  <ListItemCard
                    key={i}
                    value={risk}
                    onSave={(v) => updateListItem("risks", i, v)}
                    onDelete={() => removeListItem("risks", i)}
                  />
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => addListItem("risks")}
                >
                  <Plus className="mr-1.5 h-3.5 w-3.5" />
                  Add Risk
                </Button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">—</p>
            )}
          </BriefSection>
        </div>

        <div className={`animate-fade-up ${getDelay(8)}`}>
          <BriefSection title="Starter Prompt">
            <div className="space-y-3">
              <div className="bg-muted/50 rounded-lg p-4 font-mono text-sm whitespace-pre-wrap leading-relaxed border border-border">
                {brief.starterPrompt ?? ""}
              </div>
              <div className="flex justify-end">
                <CopyButton text={brief.starterPrompt ?? ""} />
              </div>
            </div>
          </BriefSection>
        </div>
      </div>
    </div>
  );
}
