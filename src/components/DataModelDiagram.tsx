"use client";

import { useMemo } from "react";
import {
  ReactFlow,
  Node,
  Edge,
  Background,
  Controls,
  Handle,
  Position,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import type { DataEntity } from "@/lib/types";

function EntityNode({ data }: NodeProps) {
  const entity = data as unknown as DataEntity;
  return (
    <div className="glass-panel rounded-xl px-4 py-3 min-w-[180px] shadow-lg">
      <Handle type="target" position={Position.Top} />
      <div className="micro-label text-primary mb-2">{entity.name}</div>
      <div className="space-y-0.5">
        {entity.fields.map((field, i) => (
          <div
            key={i}
            className="text-xs font-mono text-muted-foreground border-t border-border/40 pt-0.5 first:border-t-0 first:pt-0"
          >
            {field}
          </div>
        ))}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

const nodeTypes = { entity: EntityNode };

interface DataModelDiagramProps {
  entities: DataEntity[];
}

export function DataModelDiagram({ entities }: DataModelDiagramProps) {
  const { nodes, edges } = useMemo(() => {
    const nodes: Node[] = entities.map((entity, index) => ({
      id: entity.name,
      type: "entity",
      position: { x: 0, y: index * 200 },
      data: entity as unknown as Record<string, unknown>,
    }));

    const edges: Edge[] = [];
    const edgeIds = new Set<string>();

    entities.forEach((entity) => {
      entity.relationships?.forEach((rel) => {
        const edgeKey = [entity.name, rel.target].sort().join("-");
        if (!edgeIds.has(edgeKey)) {
          edgeIds.add(edgeKey);
          edges.push({
            id: `${entity.name}-${rel.target}`,
            source: entity.name,
            target: rel.target,
            label: rel.type,
            animated: true,
            style: { stroke: "var(--color-primary)" },
            labelStyle: {
              fontFamily: "var(--font-code)",
              fontSize: 10,
              color: "var(--color-muted-foreground)",
            },
          });
        }
      });
    });

    return { nodes, edges };
  }, [entities]);

  if (!entities || entities.length === 0) {
    return (
      <div className="flex items-center justify-center h-48 text-muted-foreground text-sm">
        No data model available
      </div>
    );
  }

  return (
    <div className="blueprint-surface h-[400px] overflow-hidden">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        panOnDrag
        zoomOnScroll
        nodesDraggable
        className="bg-background/20"
      >
        <Background gap={20} size={1} />
        <Controls showInteractive={false} className="[&_button]:!bg-card [&_button]:!border-border" />
      </ReactFlow>
    </div>
  );
}
