import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Code2, Cpu, GitBranch, Layers } from 'lucide-react';
import {
  DEVELOPER_PROFILE,
  FLAGSHIP_PROJECTS,
  GITHUB_LANGUAGE_METRICS,
  SKILL_DOMAINS,
  TECH_STACK_CATEGORIES,
  TECH_STACK_ITEMS,
  type ProjectItem,
  type TechCategory,
} from '../data/portfolioData';
import { soundFx } from '../utils/soundFx';

interface TechStackSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function TechStackSection({ onSelectProject }: TechStackSectionProps) {
  const [activeCategory, setActiveCategory] = useState<TechCategory>('all');
  const [hoveredLang, setHoveredLang] = useState<string | null>(null);
  const [barVisible, setBarVisible] = useState(false);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setBarVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return TECH_STACK_ITEMS;
    return TECH_STACK_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const openProjectById = (projectId?: string) => {
    if (!projectId) return;
    const target = FLAGSHIP_PROJECTS.find((p) => p.id === projectId);
    if (target) {
      soundFx.openModal();
      onSelectProject(target);
    }
  };

  return (
    <div className="techstack-wrapper">
      {/* 1. GitHub Language Telemetry Distribution */}
      <div ref={barRef} className="gh-telemetry-card">
        <div className="gh-telemetry-head">
          <div>
            <span className="gh-telemetry-kicker">
              <GitBranch size={13} /> SOURCE TELEMETRY // GITHUB.COM/{DEVELOPER_PROFILE.githubHandle.toUpperCase()}
            </span>
            <h3>Verified Repository Language Footprint</h3>
          </div>
          <a
            href={DEVELOPER_PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost-sm"
          >
            Inspect Raw Repos <ArrowUpRight size={13} />
          </a>
        </div>

        {/* Animated Monochrome Segment Bar */}
        <div className="gh-lang-bar" role="img" aria-label="GitHub repository language distribution">
          {GITHUB_LANGUAGE_METRICS.map((lang, idx) => {
            const isHighlighted = hoveredLang === lang.name;
            const shade = Math.max(0.22, 1 - idx * 0.095);
            return (
              <div
                key={lang.name}
                className={`gh-lang-segment ${isHighlighted ? 'is-active' : ''}`}
                style={{
                  width: barVisible ? `${lang.percent}%` : '0%',
                  opacity: hoveredLang && !isHighlighted ? 0.35 : shade,
                  transitionDelay: `${idx * 45}ms`,
                }}
                onMouseEnter={() => setHoveredLang(lang.name)}
                onMouseLeave={() => setHoveredLang(null)}
                title={`${lang.name}: ${lang.percent}% (${lang.bytesLabel})`}
              />
            );
          })}
        </div>

        <div className="gh-lang-legend">
          {GITHUB_LANGUAGE_METRICS.map((lang, idx) => {
            const isHighlighted = hoveredLang === lang.name;
            const shade = Math.max(0.22, 1 - idx * 0.095);
            return (
              <div
                key={lang.name}
                className={`gh-lang-pill ${isHighlighted ? 'is-active' : ''}`}
                onMouseEnter={() => setHoveredLang(lang.name)}
                onMouseLeave={() => setHoveredLang(null)}
              >
                <span className="lang-dot" style={{ opacity: shade }} />
                <span className="lang-name">{lang.name}</span>
                <span className="lang-pct">{lang.percent}%</span>
                <span className="lang-bytes">({lang.bytesLabel})</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Filterable Stack Inventory Grid */}
      <div className="techstack-toolbar">
        <span className="toolbar-label">
          <Code2 size={14} /> STACK MODULES ({filteredItems.length})
        </span>
        <div className="filter-pills" role="tablist" aria-label="Filter tech stack by layer">
          {TECH_STACK_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`filter-pill ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => {
                soundFx.click();
                setActiveCategory(cat.id);
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="techstack-grid">
        {filteredItems.map((item) => (
          <div key={item.name} className="tech-item-card">
            <div className="tech-item-top">
              <span className="tech-item-tag">{item.layerTag}</span>
              <Layers size={13} className="tech-item-icon" />
            </div>
            <h4>{item.name}</h4>
            <p>{item.usage}</p>
            <div className="tech-item-repos">
              {item.repoBadges.map((badge) => (
                <button
                  key={`${item.name}-${badge.label}`}
                  type="button"
                  className="domain-project-pill"
                  onClick={() => openProjectById(badge.projectId)}
                >
                  {badge.label} <ArrowUpRight size={11} />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 3. Domain Capability Strip */}
      <div className="domain-strip-grid">
        {SKILL_DOMAINS.map((domain) => (
          <div key={domain.id} className="domain-strip-card">
            <div className="domain-head">
              <span className="domain-code">
                <Cpu size={12} /> {domain.code}
              </span>
              <span className="domain-level">{domain.levelLabel}</span>
            </div>
            <h4>{domain.name}</h4>
            <p>{domain.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
