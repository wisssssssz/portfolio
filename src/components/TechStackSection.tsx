import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FLAGSHIP_PROJECTS, type ProjectItem } from '../data/portfolioData';
import { subscribeScroll } from '../utils/scrollEngine';
import { soundFx } from '../utils/soundFx';
import { TechAppIcon, type TechIconKey } from './TechIcons';

type IconFilter = 'all' | 'lang' | 'web' | 'mobile' | 'infra';

interface TechIconEntry {
  id: TechIconKey;
  label: string;
  filter: Exclude<IconFilter, 'all'>;
  projectId: string;
  repoHint: string;
}

const TECH_ICONS: TechIconEntry[] = [
  { id: 'python', label: 'Python', filter: 'lang', projectId: 'mangopoint', repoHint: 'mango-point' },
  { id: 'fastapi', label: 'FastAPI', filter: 'web', projectId: 'mangopoint', repoHint: 'mango-point' },
  { id: 'typescript', label: 'TypeScript', filter: 'lang', projectId: 'agape-ecosystem', repoHint: 'abaiis' },
  { id: 'javascript', label: 'JavaScript', filter: 'lang', projectId: 'pili-beach', repoHint: 'pilibeach' },
  { id: 'react', label: 'React', filter: 'web', projectId: 'mangopoint', repoHint: 'mango-point · ntfy' },
  { id: 'nextjs', label: 'Next.js', filter: 'web', projectId: 'agape-ecosystem', repoHint: 'abaiis' },
  { id: 'vite', label: 'Vite', filter: 'web', projectId: 'mangopoint', repoHint: 'mango-point' },
  { id: 'kotlin', label: 'Kotlin', filter: 'mobile', projectId: 'zejios-cafe-pos', repoHint: 'ZejiosCafeSE' },
  { id: 'android', label: 'Android', filter: 'mobile', projectId: 'zejios-cafe-pos', repoHint: 'ZejiosCafeSE' },
  { id: 'flutter', label: 'Flutter', filter: 'mobile', projectId: 'gamotsek', repoHint: 'gamotsek-main' },
  { id: 'dart', label: 'Dart', filter: 'lang', projectId: 'gamotsek', repoHint: 'gamotsek-main' },
  { id: 'go', label: 'Go', filter: 'lang', projectId: 'open-source', repoHint: 'ntfy (OSS)' },
  { id: 'php', label: 'PHP', filter: 'lang', projectId: 'agape-ecosystem', repoHint: 'AGAPE-IIS' },
  { id: 'postgresql', label: 'PostgreSQL', filter: 'infra', projectId: 'mangopoint', repoHint: 'mango-point · abaiis' },
  { id: 'supabase', label: 'Supabase', filter: 'infra', projectId: 'agape-ecosystem', repoHint: 'abaiis · ZejiosCafeSE' },
  { id: 'docker', label: 'Docker', filter: 'infra', projectId: 'mangopoint', repoHint: 'mango-point · AGAPE-IIS' },
  { id: 'playwright', label: 'Playwright', filter: 'infra', projectId: 'open-source', repoHint: 'ntfy · mango-point' },
  { id: 'vercel', label: 'Vercel', filter: 'infra', projectId: 'pili-beach', repoHint: 'pilibeach · mango-point' },
  { id: 'tailscale', label: 'Tailscale', filter: 'infra', projectId: 'mangopoint', repoHint: 'mango-point' },
  { id: 'gemini', label: 'Gemini AI', filter: 'mobile', projectId: 'mangopoint', repoHint: 'mango-point' },
  { id: 'mlkit', label: 'ML Kit OCR', filter: 'mobile', projectId: 'gamotsek', repoHint: 'gamotsek-main' },
  { id: 'maplibre', label: 'MapLibre GL', filter: 'web', projectId: 'mangopoint', repoHint: 'mango-point' },
  { id: 'htmlcss', label: 'HTML5 / CSS3', filter: 'web', projectId: 'pili-beach', repoHint: 'pilibeach · agape-showcase' },
  { id: 'git', label: 'Git', filter: 'infra', projectId: 'open-source', repoHint: 'github.com/wisssssssz' },
];

const FILTERS: { id: IconFilter; label: string }[] = [
  { id: 'all', label: 'ALL ICONS' },
  { id: 'lang', label: 'LANGUAGES' },
  { id: 'web', label: 'WEB & API' },
  { id: 'mobile', label: 'MOBILE & AI' },
  { id: 'infra', label: 'DATA & OPS' },
];

interface TechStackSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function TechStackSection({ onSelectProject }: TechStackSectionProps) {
  const [filter, setFilter] = useState<IconFilter>('all');
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredId, setHoveredId] = useState<TechIconKey | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const visibleIcons = useMemo(() => {
    if (filter === 'all') return TECH_ICONS;
    return TECH_ICONS.filter((i) => i.filter === filter);
  }, [filter]);

  // Gentle auto-orbit spotlight when not hovered
  useEffect(() => {
    if (hoveredId !== null || visibleIcons.length === 0) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % visibleIcons.length);
    }, 1700);
    return () => window.clearInterval(timer);
  }, [hoveredId, visibleIcons.length]);

  // Reset active index safely on filter change
  useEffect(() => {
    setActiveIdx(0);
  }, [filter]);

  // Subtle scroll-driven kinetic wave on the icon dock
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    return subscribeScroll((snap) => {
      const rect = el.getBoundingClientRect();
      const centerDist = (rect.top + rect.height * 0.5 - window.innerHeight * 0.5) / window.innerHeight;
      el.style.setProperty('--stack-shift', `${(centerDist * -16).toFixed(2)}px`);
      el.style.setProperty('--stack-vel', `${Math.max(-10, Math.min(10, snap.velocity * 0.45)).toFixed(2)}px`);
    });
  }, []);

  const currentIcon =
    (hoveredId ? visibleIcons.find((i) => i.id === hoveredId) : visibleIcons[activeIdx % visibleIcons.length]) ??
    visibleIcons[0];

  const handleTileMove = (e: MouseEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--rx', `${(-py * 14).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(px * 14).toFixed(2)}deg`);
  };

  const handleTileLeave = (e: MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
    setHoveredId(null);
  };

  const openLinkedProject = (projectId: string) => {
    const target = FLAGSHIP_PROJECTS.find((p) => p.id === projectId);
    if (target) {
      soundFx.openModal();
      onSelectProject(target);
    }
  };

  return (
    <div className="icon-stack-shell">
      <div className="icon-stack-topbar">
        <div className="filter-pills" role="tablist" aria-label="Filter tech stack icons">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={`filter-pill ${filter === f.id ? 'active' : ''}`}
              onClick={() => {
                soundFx.click();
                setFilter(f.id);
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {currentIcon && (
          <button
            type="button"
            className="icon-live-readout"
            onClick={() => openLinkedProject(currentIcon.projectId)}
            title={`Inspect ${currentIcon.repoHint}`}
          >
            <span className="readout-pulse" />
            <strong>{currentIcon.label}</strong>
            <span className="readout-sep">//</span>
            <span>{currentIcon.repoHint}</span>
            <ArrowUpRight size={13} />
          </button>
        )}
      </div>

      <div ref={gridRef} className="icon-dock-grid">
        {visibleIcons.map((item, idx) => {
          const isLit = hoveredId ? hoveredId === item.id : idx === activeIdx % visibleIcons.length;
          return (
            <button
              key={item.id}
              type="button"
              className={`app-icon-tile ${isLit ? 'is-lit' : ''} ${idx % 2 === 0 ? 'row-even' : 'row-odd'}`}
              style={{ animationDelay: `${idx * 35}ms` }}
              onMouseEnter={() => {
                setHoveredId(item.id);
                setActiveIdx(idx);
              }}
              onMouseMove={handleTileMove}
              onMouseLeave={handleTileLeave}
              onFocus={() => setHoveredId(item.id)}
              onBlur={() => setHoveredId(null)}
              onClick={() => openLinkedProject(item.projectId)}
              aria-label={`${item.label} — used in ${item.repoHint}`}
              title={`${item.label} (${item.repoHint})`}
            >
              <span className="tile-corner tl" aria-hidden="true" />
              <span className="tile-corner br" aria-hidden="true" />
              <TechAppIcon icon={item.id} className="app-icon-svg" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
