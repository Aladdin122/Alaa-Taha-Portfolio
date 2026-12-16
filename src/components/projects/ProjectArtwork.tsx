import type { DiagramId } from "@/lib/content/schemas";

interface ProjectArtworkProps {
  diagramId: DiagramId;
}

export function ProjectArtwork({ diagramId }: ProjectArtworkProps) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-border bg-bg p-3">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
          {diagramId}
        </span>
        <span className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted">
          Conceptual Preview
        </span>
      </div>

      <svg
        viewBox="0 0 360 132"
        aria-hidden="true"
        className="h-auto w-full"
      >
        {diagramId === "parkexchange" ? (
          <>
            {/* Segmentation frame + vehicle silhouettes + caliper gap */}
            <rect
              x="16"
              y="26"
              width="126"
              height="74"
              rx="8"
              fill="var(--surface)"
              stroke="var(--border)"
              strokeWidth="1.2"
            />
            <path
              d="M28 76 L38 50 L108 50 L126 76 Z"
              fill="none"
              stroke="var(--muted)"
              strokeWidth="1.5"
            />
            <circle cx="52" cy="80" r="8" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.5" />
            <circle cx="108" cy="80" r="8" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.5" />

            {/* Measured gap caliper */}
            <line x1="148" y1="64" x2="212" y2="64" stroke="var(--accent)" strokeWidth="1.75" strokeDasharray="3 3" />
            <line x1="148" y1="50" x2="148" y2="78" stroke="var(--accent)" strokeWidth="1.5" />
            <line x1="212" y1="50" x2="212" y2="78" stroke="var(--accent)" strokeWidth="1.5" />
            <rect x="158" y="34" width="44" height="20" rx="4" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1" />
            <text x="180" y="48" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="600">
              dx cm
            </text>

            {/* Target car bounding box */}
            <rect
              x="218"
              y="26"
              width="126"
              height="74"
              rx="8"
              fill="var(--surface)"
              stroke="var(--accent)"
              strokeWidth="1.3"
            />
            <path
              d="M234 76 L246 48 L314 48 L330 76 Z"
              fill="none"
              stroke="var(--text)"
              strokeWidth="1.5"
            />
            <circle cx="256" cy="80" r="8" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.5" />
            <circle cx="312" cy="80" r="8" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.5" />
            <text x="281" y="116" textAnchor="middle" fill="var(--muted)" fontSize="9.5">
              SAM 3 + SIFT + Wheel Scaling
            </text>
          </>
        ) : null}

        {diagramId === "adflow" ? (
          <>
            {/* Multi-workspace creative grid + credit meter + review badge */}
            <rect x="16" y="16" width="144" height="98" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.2" />
            <rect x="26" y="28" width="54" height="36" rx="4" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.2" />
            <rect x="88" y="28" width="60" height="36" rx="4" fill="var(--bg)" stroke="var(--border)" strokeWidth="1" />
            <rect x="26" y="74" width="122" height="10" rx="5" fill="var(--bg)" stroke="var(--border)" />
            <rect x="26" y="74" width="84" height="10" rx="5" fill="var(--accent)" opacity="0.75" />
            <text x="26" y="102" fill="var(--muted)" fontSize="9">
              Workspace Credits
            </text>

            <line x1="166" y1="64" x2="196" y2="64" stroke="var(--accent)" strokeWidth="1.5" />
            <rect x="202" y="16" width="142" height="98" rx="8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.2" />
            <text x="216" y="38" fill="var(--text)" fontSize="10.5" fontWeight="600">
              Creative Review
            </text>
            <rect x="216" y="50" width="114" height="22" rx="4" fill="var(--bg)" stroke="var(--border)" />
            <text x="224" y="65" fill="var(--muted)" fontSize="9">
              n8n Image / Video Gen
            </text>
            <rect x="216" y="82" width="76" height="20" rx="10" fill="var(--accent)" opacity="0.18" stroke="var(--accent)" />
            <text x="254" y="95" textAnchor="middle" fill="var(--accent)" fontSize="9" fontWeight="600">
              APPROVED
            </text>
          </>
        ) : null}

        {diagramId === "callflow" ? (
          <>
            {/* Live voice waveform + operator controls */}
            <rect x="16" y="16" width="328" height="98" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.2" />
            <circle cx="36" cy="36" r="5" fill="var(--accent)" />
            <text x="48" y="40" fill="var(--text)" fontSize="10.5" fontWeight="600">
              Live Voice Intervention Console
            </text>
            {/* Waveform bars */}
            {[40, 56, 72, 88, 104, 120, 136, 152, 168, 184, 200, 216].map((x, idx) => {
              const heights = [14, 24, 34, 18, 30, 38, 22, 28, 16, 32, 20, 14];
              const h = heights[idx];
              return (
                <rect
                  key={x}
                  x={x}
                  y={68 - h / 2}
                  width="6"
                  height={h}
                  rx="3"
                  fill={idx % 2 === 0 ? "var(--accent)" : "var(--muted)"}
                  opacity={idx % 2 === 0 ? 0.9 : 0.45}
                />
              );
            })}
            {/* Action buttons */}
            <rect x="242" y="48" width="84" height="18" rx="4" fill="var(--bg)" stroke="var(--accent)" />
            <text x="284" y="60" textAnchor="middle" fill="var(--accent)" fontSize="8.5">
              Speak / Guide
            </text>
            <rect x="242" y="74" width="84" height="18" rx="4" fill="var(--bg)" stroke="var(--border)" />
            <text x="284" y="86" textAnchor="middle" fill="var(--muted)" fontSize="8.5">
              Post-Call Eval
            </text>
          </>
        ) : null}

        {diagramId === "wheelmate" ? (
          <>
            {/* Bidirectional wishlist <-> inventory match rail */}
            <rect x="16" y="20" width="110" height="40" rx="6" fill="var(--surface)" stroke="var(--border)" />
            <text x="71" y="38" textAnchor="middle" fill="var(--text)" fontSize="9.5" fontWeight="600">
              Buyer Wishlist
            </text>
            <text x="71" y="51" textAnchor="middle" fill="var(--muted)" fontSize="8.5">
              Model · Year · Budget
            </text>

            <rect x="16" y="74" width="110" height="40" rx="6" fill="var(--surface)" stroke="var(--border)" />
            <text x="71" y="92" textAnchor="middle" fill="var(--text)" fontSize="9.5" fontWeight="600">
              New Inventory
            </text>
            <text x="71" y="105" textAnchor="middle" fill="var(--muted)" fontSize="8.5">
              Showroom Arrival
            </text>

            <line x1="126" y1="40" x2="162" y2="66" stroke="var(--accent)" strokeWidth="1.4" />
            <line x1="126" y1="94" x2="162" y2="66" stroke="var(--accent)" strokeWidth="1.4" />

            <rect x="162" y="42" width="86" height="48" rx="8" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.5" />
            <text x="205" y="63" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontWeight="600">
              2-Way Rule
            </text>
            <text x="205" y="77" textAnchor="middle" fill="var(--muted)" fontSize="8.5">
              Match Alert
            </text>

            <line x1="248" y1="66" x2="268" y2="66" stroke="var(--accent)" strokeWidth="1.4" />
            <rect x="268" y="24" width="76" height="84" rx="6" fill="var(--surface)" stroke="var(--border)" />
            <text x="306" y="46" textAnchor="middle" fill="var(--accent)" fontSize="8.5" fontWeight="600">
              Pending
            </text>
            <text x="306" y="70" textAnchor="middle" fill="var(--text)" fontSize="8.5">
              Called
            </text>
            <text x="306" y="94" textAnchor="middle" fill="var(--muted)" fontSize="8.5">
              Done
            </text>
          </>
        ) : null}

        {diagramId === "opsflow" ? (
          <>
            {/* Overnight intake -> LLM triage -> technician routing */}
            <rect x="16" y="34" width="96" height="62" rx="8" fill="var(--surface)" stroke="var(--border)" />
            <text x="64" y="61" textAnchor="middle" fill="var(--text)" fontSize="9.5" fontWeight="600">
              Overnight Call
            </text>
            <text x="64" y="76" textAnchor="middle" fill="var(--muted)" fontSize="8.5">
              Voice / Email
            </text>

            <line x1="112" y1="65" x2="136" y2="65" stroke="var(--accent)" strokeWidth="1.5" />
            <rect x="136" y="34" width="92" height="62" rx="8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.4" />
            <text x="182" y="61" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontWeight="600">
              LLM Triage
            </text>
            <text x="182" y="76" textAnchor="middle" fill="var(--muted)" fontSize="8.5">
              Classify &amp; Route
            </text>

            <line x1="228" y1="65" x2="254" y2="42" stroke="var(--border)" strokeWidth="1.4" />
            <line x1="228" y1="65" x2="254" y2="88" stroke="var(--accent)" strokeWidth="1.4" />

            <rect x="254" y="22" width="90" height="34" rx="6" fill="var(--surface)" stroke="var(--border)" />
            <text x="299" y="43" textAnchor="middle" fill="var(--muted)" fontSize="8.5">
              Dispatch Tech
            </text>
            <rect x="254" y="72" width="90" height="34" rx="6" fill="var(--surface)" stroke="var(--accent)" />
            <text x="299" y="93" textAnchor="middle" fill="var(--text)" fontSize="8.5" fontWeight="600">
              CRM Tracking
            </text>
          </>
        ) : null}

        {diagramId === "trackify" ? (
          <>
            {/* Snapshot diff comparator */}
            <rect x="16" y="20" width="146" height="92" rx="8" fill="var(--surface)" stroke="var(--border)" />
            <text x="28" y="39" fill="var(--muted)" fontSize="9" fontWeight="600">
              Snapshot T-1 → T0
            </text>
            <rect x="28" y="48" width="122" height="14" rx="3" fill="var(--bg)" />
            <rect x="28" y="68" width="122" height="14" rx="3" fill="var(--bg)" stroke="var(--accent)" strokeWidth="0.9" />
            <rect x="28" y="88" width="122" height="14" rx="3" fill="var(--bg)" />

            <line x1="162" y1="66" x2="198" y2="66" stroke="var(--accent)" strokeWidth="1.5" />
            <rect x="198" y="20" width="146" height="92" rx="8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.2" />
            <text x="212" y="40" fill="var(--text)" fontSize="9.5" fontWeight="600">
              Detected Deltas
            </text>
            <text x="212" y="61" fill="var(--accent)" fontSize="9">
              + New booking
            </text>
            <text x="212" y="79" fill="var(--text)" fontSize="9">
              ~ Time modified
            </text>
            <text x="212" y="97" fill="var(--muted)" fontSize="9">
              - Cancelled → Webhook
            </text>
          </>
        ) : null}
      </svg>
    </div>
  );
}
