import type { KeyboardEvent } from 'react';
import type { AnatomyNode } from '@/data/bodyMap';

export function zoneBadgeFill(count: number, max: number): string {
  const intensity = count / Math.max(1, max);
  if (intensity > 0.66) return '#dc2626';
  if (intensity > 0.33) return '#ea580c';
  return '#f97316';
}

export type ZoneGeometry =
  | { shape: 'path'; d: string; badge?: [number, number]; transform?: string };

interface AnatomyZoneProps {
  node: AnatomyNode;
  geometry: ZoneGeometry;
  count: number;
  max: number;
  selected: boolean;
  onSelect: (id: string) => void;
}

export function AnatomyZone({ node, geometry, count, max, selected, onSelect }: AnatomyZoneProps) {
  const badge = geometry.badge;

  return (
    <g
      className="cursor-pointer outline-none focus:outline-none focus-visible:outline-none"
      tabIndex={0}
      role="button"
      style={{ outline: 'none' }}
      data-node-id={node.id}
      aria-label={`${node.label}: ${count} incident${count === 1 ? '' : 's'}${selected ? ', selected' : ''}`}
      aria-pressed={selected}
      onClick={() => onSelect(node.id)}
      onKeyDown={(event: KeyboardEvent<SVGGElement>) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect(node.id);
        }
      }}
    >
      {geometry.shape === 'path' ? <path d={geometry.d} transform={geometry.transform} fill="transparent" fillOpacity={0} stroke="none" pointerEvents="all" /> : null}
      <title>{`${node.label}: ${count} incident${count === 1 ? '' : 's'}`}</title>
      {count > 0 && badge ? (
        <g>
          <circle cx={badge[0]} cy={badge[1]} r="4.6" fill={zoneBadgeFill(count, max)} opacity="0.95" />
          <text x={badge[0]} y={badge[1] + 1.8} textAnchor="middle" fontSize="5.4" fill="#fff" fontWeight="700">
            {count}
          </text>
        </g>
      ) : null}
    </g>
  );
}
