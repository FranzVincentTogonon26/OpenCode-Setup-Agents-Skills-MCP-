import { z } from "zod";

export const dataEntitySchema = z.object({
  name: z.string().describe("Entity name (PascalCase)"),
  fields: z
    .array(z.string())
    .describe("Field definitions (e.g. 'id: string', 'title: string')"),
  relationships: z
    .array(
      z.object({
        target: z.string().describe("Related entity name"),
        type: z
          .string()
          .describe("Relationship type e.g. 'hasMany', 'belongsTo'"),
      }),
    )
    .describe("Relationships to other entities"),
});

export const briefSchema = z.object({
  summary: z.string().describe("A concise 1-2 sentence summary of the app"),
  targetUsers: z.string().describe("Who this app is for"),
  coreFeatures: z
    .array(z.string())
    .min(3)
    .max(10)
    .describe("Key features of the app"),
  techStack: z
    .array(z.string())
    .describe("Recommended technologies, frameworks, and tools"),
  pages: z.array(z.string()).describe("Pages or routes the app needs"),
  dataModel: z
    .array(dataEntitySchema)
    .describe("Entities in the data model"),
  buildPhases: z
    .array(z.string())
    .min(3)
    .max(8)
    .describe("Sequential build phases"),
  risks: z.array(z.string()).describe("Potential risks and edge cases"),
  starterPrompt: z
    .string()
    .describe(
      "A complete copyable prompt a coding agent could use to build this app",
    ),
});
