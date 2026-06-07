import { streamText, Output } from "ai";
import { openrouter } from "@/lib/ai";
import { briefSchema } from "@/lib/schema";

export async function POST(req: Request) {
  try {
    const idea = await req.json();

    if (typeof idea !== "string" || !idea) {
      return Response.json({ error: "Idea is required" }, { status: 400 });
    }

    const result = streamText({
      model: openrouter("nvidia/nemotron-3-super-120b-a12b:free"),
      output: Output.object({ schema: briefSchema }),
      system: `You are an expert technical product manager. Given a rough app idea, generate a comprehensive project brief.

Return a JSON object with these fields:
- summary: 1-2 sentence app summary
- targetUsers: who the app serves
- coreFeatures: 3-10 key features (one line each)
- techStack: recommended technologies
- pages: pages/routes the app needs
- dataModel: entities with fields and relationships
- buildPhases: 3-8 sequential phases
- risks: potential edge cases and risks
- starterPrompt: a detailed, complete prompt a coding agent could use to build this app from scratch

Keep the brief practical and actionable. Focus on the core scope — no auth, payments, or databases unless essential.`,
      prompt: idea,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to generate brief";
    return Response.json({ error: message }, { status: 500 });
  }
}
