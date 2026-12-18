import { useEffect, useMemo, useRef, useState } from 'react';
import ForceGraph2D, { type ForceGraphMethods, type NodeObject, type LinkObject } from 'react-force-graph-2d';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, RotateCcw } from 'lucide-react';
import { featuredProjects, type Project } from '../data/projects';

type NodeKind = 'area' | 'project-research' | 'project-engineering' | 'tool';

interface GraphNode {
  id: string;
  label: string;
  shortLabel: string;
  kind: NodeKind;
  summary: string;
  val: number;
  project?: Project;
}

interface GraphLink {
  source: string;
  target: string;
}

const AREA_DEFINITIONS: { id: string; label: string; shortLabel: string; summary: string; slugs: string[] }[] = [
  {
    id: 'area-nlp',
    label: 'Natural Language Processing (NLP)',
    shortLabel: 'NLP',
    summary: 'Transformer language understanding, low-resource Bangla QA, and retrieval-grounded reasoning.',
    slugs: ['bangla-qa-mt5', 'langchain-research-agents', 'langgraph-travel-planner', 'flyrank-search-intelligence'],
  },
  {
    id: 'area-vlm',
    label: 'Vision-Language Models (VLMs)',
    shortLabel: 'VLMs',
    summary: 'Multimodal alignment with MPO/RLAIF-V and LoRA adaptation on Qwen-VL checkpoints.',
    slugs: ['qwen-vlm-alignment', 'vit-pets'],
  },
  {
    id: 'area-3d',
    label: '3D Vision',
    shortLabel: '3D Vision',
    summary: 'Geometric representations, depth cues, and visual perception in complex scenes.',
    slugs: ['yolo11-beach-waste', 'vit-pets'],
  },
  {
    id: 'area-spatial',
    label: 'Spatial Intelligence',
    shortLabel: 'Spatial AI',
    summary: 'Object scale, viewpoint reasoning, and structured spatial grounding.',
    slugs: ['qwen-vlm-alignment', 'yolo11-beach-waste'],
  },
  {
    id: 'area-world',
    label: 'World Models',
    shortLabel: 'World Models',
    summary: 'Predictive latent dynamics and multi-step planning workflows.',
    slugs: ['langgraph-travel-planner', 'langchain-research-agents'],
  },
  {
    id: 'area-embodied',
    label: 'Embodied AI',
    shortLabel: 'Embodied AI',
    summary: 'Perception-action loops and tool-using agent orchestration.',
    slugs: ['langgraph-travel-planner', 'langchain-research-agents', 'yolo11-beach-waste'],
  },
  {
    id: 'area-xai',
    label: 'Explainable AI (XAI)',
    shortLabel: 'XAI',
    summary: 'Certified ANOVA distillation, Sobol’ indices, leakage audits, and transparent failure analysis.',
    slugs: ['pact-hdmr-kd', 'flyrank-search-intelligence'],
  },
];

const TOOL_DEFINITIONS: { id: string; label: string; summary: string; slugs: string[] }[] = [
  {
    id: 'tool-pytorch',
    label: 'PyTorch & Transformers',
    summary: 'Core deep learning and Hugging Face fine-tuning stack.',
    slugs: ['pact-hdmr-kd', 'qwen-vlm-alignment', 'bangla-qa-mt5', 'audio-classification'],
  },
  {
    id: 'tool-agents',
    label: 'LangChain / LangGraph',
    summary: 'Stateful multi-agent orchestration, MCP tools, and search synthesis.',
    slugs: ['langgraph-travel-planner', 'langchain-research-agents'],
  },
  {
    id: 'tool-cv',
    label: 'Vision & Audio Encoders',
    summary: 'ViT, YOLO11, and GTZAN audio classification models.',
    slugs: ['vit-pets', 'yolo11-beach-waste', 'audio-classification'],
  },
  {
    id: 'tool-mlops',
    label: 'MLflow, Docker & FastAPI',
    summary: 'Reproducible pipelines, experiment tracking, and production APIs.',
    slugs: ['mlops-car-price', 'langgraph-travel-planner', 'flyrank-search-intelligence'],
  },
];

function shortProjectTitle(title: string): string {
  if (title.includes(':')) return title.split(':')[0].trim();
  const paren = title.indexOf('(');
  if (paren > 12) return title.slice(0, paren).trim();
  return title.length > 26 ? `${title.slice(0, 24)}…` : title;
}

const ResearchGraph = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<ForceGraphMethods<NodeObject<GraphNode>, LinkObject<GraphLink>> | undefined>(undefined);
  const [dimensions, setDimensions] = useState({ width: 760, height: 440 });
  const [isDark, setIsDark] = useState(true);
  const [hoverNode, setHoverNode] = useState<GraphNode | null>(null);
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);

  useEffect(() => {
    const syncTheme = () => setIsDark(document.documentElement.classList.contains('dark'));
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0) {
        setDimensions({
          width: Math.floor(rect.width),
          height: rect.width < 640 ? 360 : 450,
        });
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const graphData = useMemo(() => {
    const nodes: GraphNode[] = [];
    const links: GraphLink[] = [];

    for (const area of AREA_DEFINITIONS) {
      nodes.push({
        id: area.id,
        label: area.label,
        shortLabel: area.shortLabel,
        kind: 'area',
        summary: area.summary,
        val: 10,
      });
      for (const slug of area.slugs) {
        links.push({ source: area.id, target: `proj-${slug}` });
      }
    }

    for (const project of featuredProjects) {
      nodes.push({
        id: `proj-${project.slug}`,
        label: project.title,
        shortLabel: shortProjectTitle(project.title),
        kind: project.track === 'research' ? 'project-research' : 'project-engineering',
        summary: project.description,
        val: 7,
        project,
      });
    }

    for (const tool of TOOL_DEFINITIONS) {
      nodes.push({
        id: tool.id,
        label: tool.label,
        shortLabel: tool.label,
        kind: 'tool',
        summary: tool.summary,
        val: 6,
      });
      for (const slug of tool.slugs) {
        links.push({ source: tool.id, target: `proj-${slug}` });
      }
    }

    return { nodes, links };
  }, []);

  const activeNode = hoverNode ?? selectedNode;

  const connectedIds = useMemo(() => {
    const ids = new Set<string>();
    if (!activeNode) return ids;
    ids.add(activeNode.id);
    for (const link of graphData.links) {
      const s = typeof link.source === 'object' ? (link.source as GraphNode).id : link.source;
      const t = typeof link.target === 'object' ? (link.target as GraphNode).id : link.target;
      if (s === activeNode.id) ids.add(t);
      if (t === activeNode.id) ids.add(s);
    }
    return ids;
  }, [activeNode, graphData.links]);

  const connectedProjects = useMemo(() => {
    if (!selectedNode) return [];
    if (selectedNode.project) return [selectedNode.project];
    return featuredProjects.filter((p) => connectedIds.has(`proj-${p.slug}`));
  }, [selectedNode, connectedIds]);

  const colors = useMemo(
    () => ({
      area: isDark ? '#60a5fa' : '#2563eb',
      research: isDark ? '#22d3ee' : '#0284c7',
      engineering: isDark ? '#34d399' : '#059669',
      tool: isDark ? '#a78bfa' : '#7c3aed',
      text: isDark ? '#e2e8f0' : '#0f172a',
      mutedText: isDark ? 'rgba(148,163,184,0.35)' : 'rgba(100,116,139,0.35)',
      link: isDark ? 'rgba(148,163,184,0.22)' : 'rgba(100,116,139,0.24)',
      activeLink: isDark ? 'rgba(96,165,250,0.85)' : 'rgba(37,99,235,0.8)',
      pillBg: isDark ? 'rgba(15,23,42,0.85)' : 'rgba(255,255,255,0.9)',
    }),
    [isDark],
  );

  const nodeColor = (kind: NodeKind) => {
    if (kind === 'area') return colors.area;
    if (kind === 'project-research') return colors.research;
    if (kind === 'project-engineering') return colors.engineering;
    return colors.tool;
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fgRef.current?.zoomToFit(450, 40);
    }, 350);
    return () => clearTimeout(timer);
  }, [dimensions.width]);

  return (
    <div className="rounded-xl border border-border bg-surface overflow-hidden">
      {/* Toolbar & Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-border bg-muted/30 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-4 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors.area }} />
            Research Area
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors.research }} />
            Research Project
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors.engineering }} />
            Engineering System
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors.tool }} />
            Core Stack
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setSelectedNode(null);
            fgRef.current?.zoomToFit(400, 40);
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-border bg-surface text-[11px] text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          Reset view
        </button>
      </div>

      {/* Interactive Canvas */}
      <div ref={containerRef} className="relative w-full bg-background/40">
        <ForceGraph2D
          ref={fgRef}
          width={dimensions.width}
          height={dimensions.height}
          graphData={graphData}
          backgroundColor="rgba(0,0,0,0)"
          nodeRelSize={5}
          cooldownTicks={90}
          d3AlphaDecay={0.03}
          onNodeHover={(node) => setHoverNode((node as NodeObject<GraphNode> | null) ?? null)}
          onNodeClick={(node) => {
            const clicked = node as NodeObject<GraphNode>;
            setSelectedNode((prev) => (prev?.id === clicked.id ? null : clicked));
            if (typeof clicked.x === 'number' && typeof clicked.y === 'number') {
              fgRef.current?.centerAt(clicked.x, clicked.y, 400);
            }
          }}
          linkColor={(link) => {
            if (!activeNode) return colors.link;
            const s = typeof link.source === 'object' ? (link.source as GraphNode).id : String(link.source);
            const t = typeof link.target === 'object' ? (link.target as GraphNode).id : String(link.target);
            return s === activeNode.id || t === activeNode.id ? colors.activeLink : colors.link;
          }}
          linkWidth={(link) => {
            if (!activeNode) return 1;
            const s = typeof link.source === 'object' ? (link.source as GraphNode).id : String(link.source);
            const t = typeof link.target === 'object' ? (link.target as GraphNode).id : String(link.target);
            return s === activeNode.id || t === activeNode.id ? 2 : 0.7;
          }}
          nodeCanvasObject={(node, ctx, globalScale) => {
            const gNode = node as NodeObject<GraphNode>;
            const x = gNode.x ?? 0;
            const y = gNode.y ?? 0;
            const isDimmed = Boolean(activeNode && !connectedIds.has(gNode.id));
            const isHighlighted = activeNode?.id === gNode.id;
            const radius = (gNode.kind === 'area' ? 7 : 5.2) + (isHighlighted ? 2 : 0);

            ctx.save();
            ctx.globalAlpha = isDimmed ? 0.25 : 1;

            ctx.beginPath();
            ctx.arc(x, y, radius, 0, 2 * Math.PI, false);
            ctx.fillStyle = nodeColor(gNode.kind);
            ctx.fill();

            if (isHighlighted) {
              ctx.lineWidth = 2 / globalScale;
              ctx.strokeStyle = isDark ? '#ffffff' : '#0f172a';
              ctx.stroke();
            }

            const fontSize = Math.max(10 / globalScale, 3.2);
            ctx.font = `${gNode.kind === 'area' ? '600' : '500'} ${fontSize}px "JetBrains Mono", monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillStyle = isDimmed ? colors.mutedText : colors.text;
            ctx.fillText(gNode.shortLabel, x, y + radius + 2.5);
            ctx.restore();
          }}
          nodePointerAreaPaint={(node, paintColor, ctx) => {
            const gNode = node as NodeObject<GraphNode>;
            const x = gNode.x ?? 0;
            const y = gNode.y ?? 0;
            ctx.fillStyle = paintColor;
            ctx.beginPath();
            ctx.arc(x, y, 10, 0, 2 * Math.PI, false);
            ctx.fill();
          }}
        />

        {/* Floating helper hint when idle */}
        {!activeNode && (
          <div className="pointer-events-none absolute bottom-3 left-3 px-2.5 py-1 rounded-md border border-border/80 bg-surface/90 backdrop-blur-sm text-[11px] font-mono text-muted-foreground">
            Click or hover any node to explore connections · Drag to pan · Scroll to zoom
          </div>
        )}
      </div>

      {/* Selected / Hovered Detail Bar */}
      {activeNode && (
        <div className="px-4 py-3.5 border-t border-border bg-muted/25 space-y-2.5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-primary">
                {activeNode.kind === 'area'
                  ? 'Research Area'
                  : activeNode.kind === 'tool'
                    ? 'Core Stack'
                    : activeNode.kind === 'project-research'
                      ? 'Research Project'
                      : 'Engineering System'}
              </span>
              <h4 className="font-display text-sm sm:text-base font-semibold text-foreground">
                {activeNode.label}
              </h4>
              <p className="text-xs text-muted-foreground mt-0.5 max-w-3xl">
                {activeNode.summary}
              </p>
            </div>

            {activeNode.project && (
              <div className="flex items-center gap-2 shrink-0 text-xs font-mono">
                {activeNode.project.writeup && (
                  <Link
                    to={`/work/${activeNode.project.slug}`}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-primary text-primary-foreground hover:opacity-90"
                  >
                    <FileText className="w-3 h-3" />
                    Research note
                  </Link>
                )}
                {activeNode.project.github && (
                  <a
                    href={activeNode.project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-border bg-surface text-foreground hover:text-primary"
                  >
                    Artifact
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>
            )}
          </div>

          {selectedNode && !selectedNode.project && connectedProjects.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-mono text-muted-foreground">Connected projects:</span>
              {connectedProjects.map((proj) => (
                <Link
                  key={proj.slug}
                  to={proj.writeup ? `/work/${proj.slug}` : `/projects`}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-border bg-surface text-[11px] font-mono text-foreground hover:border-primary/50 hover:text-primary transition-colors"
                >
                  {shortProjectTitle(proj.title)}
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ResearchGraph;
