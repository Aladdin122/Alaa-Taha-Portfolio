import type { DiagramId } from "@/lib/content/schemas";

interface ArchitectureDiagramProps {
  diagramId: DiagramId;
  title: string;
  steps: string[];
}

interface NodeBox {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  accent?: boolean;
}

interface EdgeLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

interface DiagramSpec {
  viewBox: string;
  nodes: NodeBox[];
  edges: EdgeLine[];
}

const DIAGRAMS: Record<DiagramId, DiagramSpec> = {
  parkexchange: {
    viewBox: "0 0 760 220",
    nodes: [
      { x: 16, y: 24, w: 165, h: 64, label: "Ref Photo + Length", sub: "Known cm scale" },
      { x: 215, y: 24, w: 165, h: 64, label: "Stage 1: Calibration", sub: "SAM 3 + overhang", accent: true },
      { x: 16, y: 124, w: 165, h: 64, label: "Parking Photo + Side", sub: "Front / rear target" },
      { x: 415, y: 74, w: 165, h: 68, label: "Stage 2: Match & Scale", sub: "SIFT / HSV / Wheel ref", accent: true },
      { x: 610, y: 74, w: 134, h: 68, label: "Clearance (cm)", sub: "+ Annotated view" },
    ],
    edges: [
      { x1: 181, y1: 56, x2: 215, y2: 56 },
      { x1: 380, y1: 56, x2: 415, y2: 96 },
      { x1: 181, y1: 156, x2: 415, y2: 120 },
      { x1: 580, y1: 108, x2: 610, y2: 108 },
    ],
  },
  adflow: {
    viewBox: "0 0 760 220",
    nodes: [
      { x: 16, y: 76, w: 145, h: 64, label: "Client Workspace", sub: "Auth + RBAC" },
      { x: 192, y: 76, w: 145, h: 64, label: "Next.js API", sub: "Credits + data", accent: true },
      { x: 192, y: 16, w: 145, h: 42, label: "Stripe Credits", sub: "Usage ledger" },
      { x: 192, y: 160, w: 145, h: 42, label: "Firestore", sub: "Workspace store" },
      { x: 372, y: 76, w: 165, h: 64, label: "n8n AI Workflow", sub: "Image / video gen", accent: true },
      { x: 572, y: 76, w: 170, h: 64, label: "Human Review", sub: "Approve -> deliver" },
    ],
    edges: [
      { x1: 161, y1: 108, x2: 192, y2: 108 },
      { x1: 264, y1: 76, x2: 264, y2: 58 },
      { x1: 264, y1: 140, x2: 264, y2: 160 },
      { x1: 337, y1: 108, x2: 372, y2: 108 },
      { x1: 537, y1: 108, x2: 572, y2: 108 },
    ],
  },
  callflow: {
    viewBox: "0 0 760 220",
    nodes: [
      { x: 16, y: 76, w: 148, h: 64, label: "Operator Console", sub: "Next.js + NextAuth" },
      { x: 196, y: 76, w: 152, h: 64, label: "Server BFF", sub: "Queue + live control", accent: true },
      { x: 196, y: 156, w: 152, h: 46, label: "Airtable Store", sub: "Leads + transcripts" },
      { x: 382, y: 24, w: 160, h: 60, label: "n8n Scheduler", sub: "Timezone launches" },
      { x: 382, y: 120, w: 160, h: 64, label: "Vapi Voice Agent", sub: "Live intervention", accent: true },
      { x: 576, y: 76, w: 168, h: 64, label: "Post-Call Eval", sub: "OpenAI summary" },
    ],
    edges: [
      { x1: 164, y1: 108, x2: 196, y2: 108 },
      { x1: 272, y1: 140, x2: 272, y2: 156 },
      { x1: 348, y1: 96, x2: 382, y2: 54 },
      { x1: 348, y1: 120, x2: 382, y2: 148 },
      { x1: 462, y1: 84, x2: 462, y2: 120 },
      { x1: 542, y1: 148, x2: 576, y2: 112 },
    ],
  },
  wheelmate: {
    viewBox: "0 0 760 210",
    nodes: [
      { x: 16, y: 28, w: 170, h: 60, label: "Buyer Wishlists", sub: "Models, years, budget" },
      { x: 16, y: 120, w: 170, h: 60, label: "Vehicle Inventory", sub: "Add / edit stock" },
      { x: 224, y: 72, w: 190, h: 68, label: "Bidirectional Matcher", sub: "Deterministic rules", accent: true },
      { x: 452, y: 72, w: 148, h: 68, label: "Match Alert", sub: "One-tap call" },
      { x: 632, y: 72, w: 112, h: 68, label: "Follow-up", sub: "Pending->Done" },
    ],
    edges: [
      { x1: 186, y1: 58, x2: 224, y2: 96 },
      { x1: 186, y1: 150, x2: 224, y2: 118 },
      { x1: 414, y1: 106, x2: 452, y2: 106 },
      { x1: 600, y1: 106, x2: 632, y2: 106 },
    ],
  },
  opsflow: {
    viewBox: "0 0 760 170",
    nodes: [
      { x: 16, y: 52, w: 162, h: 64, label: "Overnight Intake", sub: "Voice (Vapi) + Email" },
      { x: 210, y: 52, w: 168, h: 64, label: "LLM Classification", sub: "Category + urgency", accent: true },
      { x: 410, y: 52, w: 164, h: 64, label: "Make + Webhooks", sub: "Technician routing" },
      { x: 606, y: 52, w: 138, h: 64, label: "GoHighLevel", sub: "Resolution log" },
    ],
    edges: [
      { x1: 178, y1: 84, x2: 210, y2: 84 },
      { x1: 378, y1: 84, x2: 410, y2: 84 },
      { x1: 574, y1: 84, x2: 606, y2: 84 },
    ],
  },
  trackify: {
    viewBox: "0 0 760 170",
    nodes: [
      { x: 16, y: 52, w: 154, h: 64, label: "node-cron Job", sub: "Scheduled trigger" },
      { x: 202, y: 52, w: 164, h: 64, label: "Puppeteer Sync", sub: "3 US locations" },
      { x: 398, y: 52, w: 168, h: 64, label: "Snapshot Diff", sub: "New / edit / cancel", accent: true },
      { x: 598, y: 52, w: 146, h: 64, label: "CRM Webhooks", sub: "Axios -> GHL" },
    ],
    edges: [
      { x1: 170, y1: 84, x2: 202, y2: 84 },
      { x1: 366, y1: 84, x2: 398, y2: 84 },
      { x1: 566, y1: 84, x2: 598, y2: 84 },
    ],
  },
};

export function ArchitectureDiagram({
  diagramId,
  title,
  steps,
}: ArchitectureDiagramProps) {
  const spec = DIAGRAMS[diagramId];

  return (
    <figure className="rounded-xl border border-border bg-surface p-5 md:p-6">
      <div className="overflow-x-auto">
        <svg
          viewBox={spec.viewBox}
          aria-hidden="true"
          className="h-auto min-w-[540px] w-full"
        >
          <defs>
            <marker
              id={`arrow-${diagramId}`}
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 Z" fill="var(--accent)" />
            </marker>
          </defs>

          {spec.edges.map((edge, idx) => (
            <line
              key={idx}
              x1={edge.x1}
              y1={edge.y1}
              x2={edge.x2}
              y2={edge.y2}
              stroke="var(--border)"
              strokeWidth="2"
              markerEnd={`url(#arrow-${diagramId})`}
            />
          ))}

          {spec.nodes.map((node, idx) => (
            <g key={idx}>
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="10"
                fill="var(--bg)"
                stroke={node.accent ? "var(--accent)" : "var(--border)"}
                strokeWidth={node.accent ? "1.75" : "1.25"}
              />
              <text
                x={node.x + node.w / 2}
                y={node.y + (node.sub ? node.h / 2 - 4 : node.h / 2 + 4)}
                textAnchor="middle"
                fill="var(--text)"
                fontSize="12.5"
                fontWeight="600"
              >
                {node.label}
              </text>
              {node.sub ? (
                <text
                  x={node.x + node.w / 2}
                  y={node.y + node.h / 2 + 14}
                  textAnchor="middle"
                  fill="var(--muted)"
                  fontSize="11"
                >
                  {node.sub}
                </text>
              ) : null}
            </g>
          ))}
        </svg>
      </div>

      <figcaption className="mt-4 border-t border-border pt-4">
        <p className="font-mono text-xs uppercase tracking-wider text-accent">
          Architecture Flow — {title}
        </p>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-muted">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
