import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { ArrowLeft, ChevronRight, Layers, RotateCcw } from 'lucide-react';
import type { ArchitectureEdge, ArchitectureNode } from '@/data/portfolioData';
import { cn } from '@/lib/utils';

interface Pos {
  x: number;
  y: number;
}

const NODE_W = 212;
const NODE_H = 102;

function computeDefaultPositions(
  nodes: ArchitectureNode[],
  stageWidth: number,
  stageHeight: number
): Record<string, Pos> {
  const padX = 24;
  const padY = 24;
  const maxX = Math.max(padX, stageWidth - NODE_W - padX);
  const maxY = Math.max(padY, stageHeight - NODE_H - padY);
  const count = Math.max(nodes.length, 1);

  const map: Record<string, Pos> = {};
  nodes.forEach((node, idx) => {
    if (node.layout) {
      map[node.id] = {
        x: Math.round(padX + node.layout.x * (maxX - padX)),
        y: Math.round(padY + node.layout.y * (maxY - padY)),
      };
    } else {
      const stepX = count === 1 ? 0 : Math.min(265, (maxX - padX) / (count - 1));
      const totalW = stepX * (count - 1);
      const startX = padX + (maxX - padX - totalW) / 2;
      const centerY = padY + (maxY - padY) / 2;
      const wave = count <= 2 ? 0 : idx % 2 === 0 ? -36 : 36;
      map[node.id] = {
        x: Math.round(startX + idx * stepX),
        y: Math.round(Math.max(padY, Math.min(maxY, centerY + wave))),
      };
    }
  });
  return map;
}

function buildSmartEdgePath(
  a: Pos,
  b: Pos,
  style?: ArchitectureEdge['style']
): { d: string; labelX: number; labelY: number } {
  const acx = a.x + NODE_W / 2;
  const acy = a.y + NODE_H / 2;
  const bcx = b.x + NODE_W / 2;
  const bcy = b.y + NODE_H / 2;
  const dx = bcx - acx;
  const dy = bcy - acy;

  // Dedicated sweeping feedback curve underneath nodes so loops never collide
  if (style === 'feedback') {
    const startX = a.x + NODE_W / 2;
    const startY = a.y + NODE_H;
    const endX = b.x + NODE_W / 2;
    const endY = b.y + NODE_H;
    const bowY = Math.max(startY, endY) + 92;
    const d = `M ${startX} ${startY} C ${startX} ${bowY}, ${endX} ${bowY}, ${endX} ${endY}`;
    return {
      d,
      labelX: (startX + endX) / 2,
      labelY: (bowY * 0.75 + Math.max(startY, endY) * 0.25) - 4,
    };
  }

  // Primarily vertical connection (top ↔ bottom)
  if (Math.abs(dy) > Math.abs(dx) * 1.15) {
    const goingDown = dy >= 0;
    const x1 = acx;
    const y1 = goingDown ? a.y + NODE_H : a.y;
    const x2 = bcx;
    const y2 = goingDown ? b.y : b.y + NODE_H;
    const curve = Math.max(42, Math.abs(y2 - y1) * 0.5);
    const d = `M ${x1} ${y1} C ${x1} ${y1 + (goingDown ? curve : -curve)}, ${x2} ${y2 + (goingDown ? -curve : curve)}, ${x2} ${y2}`;
    return { d, labelX: (x1 + x2) / 2, labelY: (y1 + y2) / 2 };
  }

  // Primarily horizontal connection (left ↔ right)
  const goingRight = dx >= 0;
  const x1 = goingRight ? a.x + NODE_W : a.x;
  const y1 = acy;
  const x2 = goingRight ? b.x : b.x + NODE_W;
  const y2 = bcy;
  const curve = Math.max(48, Math.abs(x2 - x1) * 0.45);
  const d = `M ${x1} ${y1} C ${x1 + (goingRight ? curve : -curve)} ${y1}, ${x2 + (goingRight ? -curve : curve)} ${y2}, ${x2} ${y2}`;
  return { d, labelX: (x1 + x2) / 2, labelY: (y1 + y2) / 2 };
}

interface NestedArchitectureGraphProps {
  rootTitle: string;
  nodes: ArchitectureNode[];
  edges?: ArchitectureEdge[];
  activeNodeId: string;
  onSelectNode: (node: ArchitectureNode) => void;
  onPathChange: (path: ArchitectureNode[]) => void;
  path: ArchitectureNode[];
}

export function NestedArchitectureGraph({
  rootTitle,
  nodes,
  edges,
  activeNodeId,
  onSelectNode,
  onPathChange,
  path,
}: NestedArchitectureGraphProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageSize, setStageSize] = useState({ width: 1120, height: 470 });
  const [positions, setPositions] = useState<Record<string, Pos>>({});
  const [hasMoved, setHasMoved] = useState(false);

  const dragRef = useRef<{
    id: string;
    startClientX: number;
    startClientY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);

  const levelKey = `${rootTitle}:${path.map((n) => n.id).join('/')}`;

  const resolvedEdges = useMemo<ArchitectureEdge[]>(() => {
    if (edges && edges.length > 0) return edges;
    return nodes.slice(0, -1).map((n, i) => ({
      from: n.id,
      to: nodes[i + 1].id,
      style: 'primary',
    }));
  }, [edges, nodes]);

  const nodeIndexById = useMemo(() => {
    const m = new Map<string, number>();
    nodes.forEach((n, i) => m.set(n.id, i));
    return m;
  }, [nodes]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0) {
        setStageSize({ width: rect.width, height: rect.height || 470 });
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    setPositions(computeDefaultPositions(nodes, stageSize.width, stageSize.height));
    setHasMoved(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [levelKey, Math.round(stageSize.width / 80)]);

  const getPos = (node: ArchitectureNode, index: number): Pos => {
    if (positions[node.id]) return positions[node.id];
    const fallback = computeDefaultPositions(nodes, stageSize.width, stageSize.height);
    return fallback[node.id] ?? { x: 24 + index * 220, y: 80 };
  };

  const handlePointerDown = (
    event: ReactPointerEvent<HTMLDivElement>,
    node: ArchitectureNode,
    index: number
  ) => {
    if ((event.target as HTMLElement).closest('button[data-drill="true"]')) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const current = getPos(node, index);
    dragRef.current = {
      id: node.id,
      startClientX: event.clientX,
      startClientY: event.clientY,
      origX: current.x,
      origY: current.y,
      moved: false,
    };
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = event.clientX - drag.startClientX;
    const dy = event.clientY - drag.startClientY;

    if (Math.hypot(dx, dy) > 4) {
      drag.moved = true;
      setHasMoved(true);
    }

    const maxX = Math.max(20, stageSize.width - NODE_W - 12);
    const maxY = Math.max(20, stageSize.height - NODE_H - 12);
    setPositions((prev) => ({
      ...prev,
      [drag.id]: {
        x: Math.max(12, Math.min(maxX, drag.origX + dx)),
        y: Math.max(12, Math.min(maxY, drag.origY + dy)),
      },
    }));
  };

  const handlePointerUp = (
    event: ReactPointerEvent<HTMLDivElement>,
    node: ArchitectureNode
  ) => {
    const drag = dragRef.current;
    if (!drag) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const wasClick = !drag.moved;
    dragRef.current = null;
    if (wasClick) onSelectNode(node);
  };

  const drillInto = (node: ArchitectureNode) => {
    if (!node.children || node.children.length === 0) return;
    onPathChange([...path, node]);
    onSelectNode(node.children[0]);
  };

  const jumpToDepth = (depth: number) => {
    onPathChange(path.slice(0, depth));
  };

  const resetLayout = () => {
    setPositions(computeDefaultPositions(nodes, stageSize.width, stageSize.height));
    setHasMoved(false);
  };

  return (
    <div className="w-full">
      {/* Breadcrumb bar + legend */}
      <div className="mx-auto mb-2 flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
          {path.length > 0 ? (
            <button
              type="button"
              onClick={() => jumpToDepth(path.length - 1)}
              className="mr-1 inline-flex items-center gap-1 rounded-md border border-line bg-surface px-2.5 py-1 text-[11px] text-ink-secondary transition-colors hover:border-accent hover:text-accent"
            >
              <ArrowLeft className="h-3 w-3" aria-hidden="true" />
              Back
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => jumpToDepth(0)}
            className={cn(
              'rounded px-1.5 py-0.5 transition-colors',
              path.length === 0 ? 'font-semibold text-accent' : 'text-ink-muted hover:text-ink'
            )}
          >
            {rootTitle}
          </button>

          {path.map((crumb, idx) => (
            <span key={crumb.id} className="inline-flex items-center gap-1">
              <ChevronRight className="h-3 w-3 text-ink-muted" aria-hidden="true" />
              <button
                type="button"
                onClick={() => jumpToDepth(idx + 1)}
                className={cn(
                  'rounded px-1.5 py-0.5 transition-colors',
                  idx === path.length - 1
                    ? 'font-semibold text-accent'
                    : 'text-ink-muted hover:text-ink'
                )}
              >
                {crumb.label}
              </button>
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
          <span className="inline-flex items-center gap-1">
            <span className="h-0.5 w-3 bg-accent" aria-hidden="true" />
            Sync
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-0.5 w-3 border-b border-dashed border-signal" aria-hidden="true" />
            Async
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-0.5 w-3 border-b border-dotted border-ink-muted" aria-hidden="true" />
            Feedback
          </span>
          {path.length > 0 ? (
            <span className="rounded-full border border-line bg-surface px-2 py-0.5">
              Sample internal breakdown
            </span>
          ) : null}
          {hasMoved ? (
            <button
              type="button"
              onClick={resetLayout}
              className="inline-flex items-center gap-1 rounded-full border border-line-strong bg-surface px-2.5 py-0.5 text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset
            </button>
          ) : null}
        </div>
      </div>

      {/* Open, borderless DAG stage */}
      <div
        ref={stageRef}
        className="relative mx-auto h-[450px] w-full max-w-[1360px] touch-none overflow-x-auto sm:h-[490px] sm:overflow-visible"
      >
        <div className="relative h-full min-w-[920px] sm:min-w-0">
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <marker
                id="dag-arrow-primary"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--brand-accent)" />
              </marker>
              <marker
                id="dag-arrow-async"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--semantic-signal)" />
              </marker>
              <marker
                id="dag-arrow-feedback"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--fg-muted)" />
              </marker>
            </defs>

            {resolvedEdges.map((edge, idx) => {
              const fromIdx = nodeIndexById.get(edge.from);
              const toIdx = nodeIndexById.get(edge.to);
              if (fromIdx === undefined || toIdx === undefined) return null;

              const a = getPos(nodes[fromIdx], fromIdx);
              const b = getPos(nodes[toIdx], toIdx);
              const { d, labelX, labelY } = buildSmartEdgePath(a, b, edge.style);

              const highlighted =
                edge.from === activeNodeId || edge.to === activeNodeId;
              const stroke =
                edge.style === 'async'
                  ? 'var(--semantic-signal)'
                  : edge.style === 'feedback'
                    ? 'var(--fg-muted)'
                    : 'var(--brand-accent)';
              const marker =
                edge.style === 'async'
                  ? 'url(#dag-arrow-async)'
                  : edge.style === 'feedback'
                    ? 'url(#dag-arrow-feedback)'
                    : 'url(#dag-arrow-primary)';
              const dash =
                edge.style === 'async'
                  ? '6 5'
                  : edge.style === 'feedback'
                    ? '3 5'
                    : undefined;

              return (
                <g key={`${edge.from}-${edge.to}-${idx}`}>
                  <path
                    d={d}
                    fill="none"
                    stroke={stroke}
                    strokeOpacity={highlighted ? 0.95 : 0.48}
                    strokeWidth={highlighted ? 2.1 : 1.5}
                    strokeDasharray={dash}
                    markerEnd={marker}
                  />
                  <circle r={highlighted ? 3.8 : 2.8} fill={stroke} className="svg-motion-only">
                    <animateMotion
                      dur={edge.style === 'feedback' ? '3.6s' : '2.4s'}
                      begin={`${idx * 0.35}s`}
                      repeatCount="indefinite"
                      path={d}
                    />
                  </circle>
                  {edge.label ? (
                    <g transform={`translate(${labelX}, ${labelY})`}>
                      <rect
                        x={-(edge.label.length * 3.1 + 7)}
                        y={-8.5}
                        width={edge.label.length * 6.2 + 14}
                        height="17"
                        rx="4"
                        fill="var(--bg-canvas)"
                        stroke="var(--border-subtle)"
                        strokeWidth="1"
                      />
                      <text
                        textAnchor="middle"
                        y="3.5"
                        fill="var(--fg-secondary)"
                        fontSize="9"
                        fontFamily="var(--font-mono)"
                      >
                        {edge.label}
                      </text>
                    </g>
                  ) : null}
                </g>
              );
            })}
          </svg>

          {/* Draggable DAG nodes */}
          {nodes.map((node, idx) => {
            const pos = getPos(node, idx);
            const selected = node.id === activeNodeId;
            const hasChildren = Boolean(node.children && node.children.length > 0);

            return (
              <div
                key={node.id}
                role="button"
                tabIndex={0}
                aria-pressed={selected}
                onPointerDown={(e) => handlePointerDown(e, node, idx)}
                onPointerMove={handlePointerMove}
                onPointerUp={(e) => handlePointerUp(e, node)}
                onDoubleClick={() => {
                  if (hasChildren) drillInto(node);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (selected && hasChildren) drillInto(node);
                    else onSelectNode(node);
                  }
                }}
                style={{
                  width: NODE_W,
                  minHeight: NODE_H,
                  transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
                }}
                className={cn(
                  'absolute top-0 left-0 flex cursor-grab flex-col justify-between select-none rounded-xl border p-3.5 text-left backdrop-blur-sm active:cursor-grabbing',
                  selected
                    ? 'z-20 border-accent bg-surface shadow-[0_12px_32px_-12px_var(--brand-accent)] ring-1 ring-accent/40'
                    : 'z-10 border-line-strong/80 bg-surface shadow-[var(--card-shadow)] hover:border-accent/60'
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted tabular-nums">
                      0{idx + 1} · {node.layer}
                    </span>
                    <span
                      className={cn(
                        'h-2 w-2 rounded-full',
                        selected ? 'signal-pulse bg-accent' : 'bg-signal'
                      )}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 text-sm font-semibold text-ink">{node.label}</p>
                  <p className="mt-0.5 font-mono text-[10.5px] leading-snug text-accent">
                    {node.tech}
                  </p>
                </div>

                {hasChildren ? (
                  <button
                    type="button"
                    data-drill="true"
                    onClick={(e) => {
                      e.stopPropagation();
                      drillInto(node);
                    }}
                    className="mt-2.5 inline-flex w-fit items-center gap-1 rounded bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-medium text-accent transition-colors hover:bg-accent hover:text-accent-fg"
                  >
                    <Layers className="h-3 w-3" aria-hidden="true" />
                    Inspect internals ({node.children?.length}) →
                  </button>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      <p className="px-4 text-center font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-muted">
        Drag any node anywhere · Edges &amp; loops reroute live · Click to inspect internals
      </p>
    </div>
  );
}
