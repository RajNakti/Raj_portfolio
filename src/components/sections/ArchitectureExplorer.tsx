import { useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { ArrowRight } from 'lucide-react';
import { projects, type ArchitectureNode } from '@/data/portfolioData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { NestedArchitectureGraph } from '@/components/sections/NestedArchitectureGraph';
import { cn } from '@/lib/utils';

const EXPLORABLE_PROJECTS = projects.filter(
  (p) => p.architectureNodes && p.architectureNodes.length > 0
);

export function ArchitectureExplorer() {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    EXPLORABLE_PROJECTS[0]?.slug ?? ''
  );
  const [pathBySlug, setPathBySlug] = useState<Record<string, ArchitectureNode[]>>({});
  const [selectedNodeIdByLevel, setSelectedNodeIdByLevel] = useState<Record<string, string>>({});

  return (
    <section
      id="architecture"
      className="relative overflow-x-clip border-b border-line py-20 sm:py-24"
    >
      {/* Subtle open architectural grid spanning edge-to-edge */}
      <div
        className="architectural-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_90%_80%_at_50%_50%,black,transparent)]"
        aria-hidden="true"
      />

      <Tabs.Root value={selectedSlug} onValueChange={setSelectedSlug} className="relative z-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            index="03"
            eyebrow="Architecture Explorer"
            title="Interactive nested system graphs"
            description="Drag nodes freely across the open canvas — edges flex live. Click any node with internals to drill down deeper into its sub-architecture."
          />

          <Tabs.List
            aria-label="Select system architecture"
            className="mb-5 flex flex-wrap gap-2"
          >
            {EXPLORABLE_PROJECTS.map((project) => (
              <Tabs.Trigger
                key={project.slug}
                value={project.slug}
                className={cn(
                  'rounded-md border px-4 py-2 font-mono text-xs transition-colors',
                  selectedSlug === project.slug
                    ? 'border-accent bg-accent-soft font-medium text-accent'
                    : 'border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink'
                )}
              >
                {project.title}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </div>

        {EXPLORABLE_PROJECTS.map((project) => {
          const path = pathBySlug[project.slug] ?? [];
          const currentParent = path.length > 0 ? path[path.length - 1] : null;
          const currentNodes = currentParent
            ? currentParent.children ?? []
            : project.architectureNodes ?? [];
          const currentEdges = currentParent
            ? currentParent.childEdges
            : project.architectureEdges;

          const levelKey = `${project.slug}:${path.map((p) => p.id).join('/')}`;
          const activeNodeId =
            selectedNodeIdByLevel[levelKey] ?? currentNodes[0]?.id ?? '';
          const activeNode =
            currentNodes.find((n) => n.id === activeNodeId) ?? currentNodes[0];

          const handleSelectNode = (node: ArchitectureNode) =>
            setSelectedNodeIdByLevel((prev) => ({ ...prev, [levelKey]: node.id }));

          const handlePathChange = (nextPath: ArchitectureNode[]) =>
            setPathBySlug((prev) => ({ ...prev, [project.slug]: nextPath }));

          return (
            <Tabs.Content
              key={project.slug}
              value={project.slug}
              className="focus:outline-none"
            >
              <NestedArchitectureGraph
                rootTitle={project.title}
                nodes={currentNodes}
                edges={currentEdges}
                activeNodeId={activeNodeId}
                onSelectNode={handleSelectNode}
                onPathChange={handlePathChange}
                path={path}
              />

              {/* Node quick-select strip + Role / Trade-off detail */}
              <div className="mx-auto mt-6 max-w-6xl space-y-4 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-wrap items-center gap-2">
                  {currentNodes.map((node, index) => (
                    <div key={node.id} className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleSelectNode(node)}
                        aria-pressed={node.id === activeNode?.id}
                        className={cn(
                          'rounded-md border px-3 py-1.5 font-mono text-[11px] transition-colors',
                          node.id === activeNode?.id
                            ? 'border-accent bg-accent text-accent-fg'
                            : 'border-line bg-surface text-ink-secondary hover:text-ink'
                        )}
                      >
                        0{index + 1} · {node.label}
                      </button>
                      {index < currentNodes.length - 1 ? (
                        <ArrowRight className="h-3 w-3 text-ink-muted" aria-hidden="true" />
                      ) : null}
                    </div>
                  ))}
                </div>

                {activeNode ? (
                  <div className="studio-card grid gap-5 p-5 md:grid-cols-2 md:p-6">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                        Component Role — {activeNode.label}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {activeNode.detail}
                      </p>
                    </div>
                    <div className="border-t border-line pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                        Key Trade-Off
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {activeNode.tradeoff}
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>
            </Tabs.Content>
          );
        })}
      </Tabs.Root>
    </section>
  );
}
