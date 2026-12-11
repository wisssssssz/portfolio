import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import {
  ArrowUpRight,
  ChevronRight,
  Command,
  Contrast,
  ExternalLink,
  GitBranch,
  Layers,
  Shield,
  Sparkles,
  Terminal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  DEVELOPER_PROFILE,
  FLAGSHIP_PROJECTS,
  PROJECT_CATEGORIES,
  type PolarityTheme,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolioData';
import { SpatialCanvas } from './components/SpatialCanvas';
import { ProjectVisualizer } from './components/ProjectVisualizer';
import { ProjectDossierModal } from './components/ProjectDossierModal';
import { CommandPalette, CommandTerminal } from './components/CommandTerminal';
import { TechStackSection } from './components/TechStackSection';
import { ProfileSection } from './components/ProfileSection';
import { ContactUplink } from './components/ContactUplink';
import { ThemePortrait } from './components/ThemePortrait';
import { KineticRibbon } from './components/KineticRibbon';
import { ScrambleText } from './components/ScrambleText';
import { ScrollReveal, ScrollTimeline } from './components/ScrollChoreography';
import { initScrollEngine, subscribeScroll } from './utils/scrollEngine';
import { soundFx } from './utils/soundFx';

const SECTORS = [
  { id: 'top', label: '00 // COMMAND' },
  { id: 'profile', label: '01 // PROFILE' },
  { id: 'projects', label: '02 // SYSTEMS' },
  { id: 'stack', label: '03 // STACK' },
  { id: 'timeline', label: '04 // TRAJECTORY' },
  { id: 'terminal', label: '05 // SHELL' },
  { id: 'contact', label: '06 // UPLINK' },
];

export function App() {
  const [polarity, setPolarity] = useState<PolarityTheme>('noir');
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [scrollVelLabel, setScrollVelLabel] = useState('IDLE');
  const [activeSector, setActiveSector] = useState('top');

  const heroLeftRef = useRef<HTMLDivElement | null>(null);
  const heroRightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-polarity', polarity);
  }, [polarity]);

  useEffect(() => {
    const cleanupScroll = initScrollEngine();

    let lastUiTick = 0;
    const unsub = subscribeScroll((snap) => {
      // Hero scroll-linked parallax & 3D split scrub (direct DOM updates, zero React lag)
      const heroY = Math.min(snap.y, 650);
      if (heroLeftRef.current) {
        const fade = Math.max(0.25, 1 - heroY / 720);
        heroLeftRef.current.style.transform = `translate3d(0, ${(heroY * -0.11).toFixed(1)}px, 0)`;
        heroLeftRef.current.style.opacity = fade.toFixed(3);
      }
      if (heroRightRef.current) {
        const tilt = Math.min(12, heroY * 0.018);
        heroRightRef.current.style.transform = `perspective(1100px) translate3d(0, ${(heroY * -0.06).toFixed(1)}px, 0) rotateX(${tilt.toFixed(2)}deg)`;
      }

      const now = performance.now();
      if (now - lastUiTick > 45) {
        lastUiTick = now;
        setScrollPercent(Math.round(snap.progress * 100));
        setScrollVelLabel(snap.speed > 0.6 ? `${snap.velocity > 0 ? '+' : ''}${Math.round(snap.velocity)} px/f` : 'IDLE');

        // Detect active viewport sector
        let current = 'top';
        for (const s of SECTORS) {
          const el = document.getElementById(s.id);
          if (el) {
            const top = el.getBoundingClientRect().top;
            if (top <= window.innerHeight * 0.42) current = s.id;
          }
        }
        setActiveSector(current);
      }
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        soundFx.click();
        setPaletteOpen((open) => !open);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      unsub();
      cleanupScroll();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const toggleSfx = () => {
    const next = !sfxEnabled;
    soundFx.enabled = next;
    setSfxEnabled(next);
    if (next) soundFx.openModal();
    return next;
  };

  const togglePolarity = () => {
    soundFx.click();
    setPolarity((p) => (p === 'noir' ? 'invert' : 'noir'));
  };

  const jumpToSection = (id: string) => {
    soundFx.click();
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Interactive 3D spotlight + gentle tilt on project cards
  const handleCardPointerMove = (e: MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    card.style.setProperty('--mx', `${x.toFixed(1)}px`);
    card.style.setProperty('--my', `${y.toFixed(1)}px`);
    card.style.setProperty('--rx', `${(-py * 5.5).toFixed(2)}deg`);
    card.style.setProperty('--ry', `${(px * 5.5).toFixed(2)}deg`);
  };

  const handleCardPointerLeave = (e: MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  };

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return FLAGSHIP_PROJECTS;
    return FLAGSHIP_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const activeSectorObj = SECTORS.find((s) => s.id === activeSector) ?? SECTORS[0];

  return (
    <div className="app-shell">
      <SpatialCanvas polarity={polarity} />
      <div className="scanline-overlay" aria-hidden="true" />

      {/* Top Scroll Progress Razor Line */}
      <div className="top-progress-track" aria-hidden="true">
        <div className="top-progress-bar" style={{ transform: `scaleX(${scrollPercent / 100})` }} />
      </div>

      {/* Top HUD Navigation */}
      <header className="hud-navbar">
        <div className="nav-inner">
          <a
            href="#top"
            className="brand-mark"
            onClick={(e) => {
              e.preventDefault();
              jumpToSection('top');
            }}
          >
            <span className="brand-dot" />
            <span className="brand-text">
              WISSSSSSSZ<span className="brand-slash"> // </span>
              <span className="brand-sector">{activeSectorObj.label}</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {SECTORS.slice(1).map((sec) => (
              <button
                key={sec.id}
                type="button"
                className={activeSector === sec.id ? 'is-current' : ''}
                onClick={() => jumpToSection(sec.id)}
              >
                {sec.label.split('// ')[1]}
              </button>
            ))}
          </nav>

          <div className="nav-controls">
            <button
              type="button"
              className={`hud-icon-btn ${polarity === 'invert' ? 'is-on' : ''}`}
              onClick={togglePolarity}
              title="Switch between Dark and Light theme"
              aria-label="Toggle Dark and Light theme"
            >
              <Contrast size={15} />
              <span className="hide-sm">{polarity === 'noir' ? 'DARK' : 'LIGHT'}</span>
            </button>

            <button
              type="button"
              className={`hud-icon-btn ${sfxEnabled ? 'is-on' : ''}`}
              onClick={toggleSfx}
              title={sfxEnabled ? 'Mute synthesized UI audio' : 'Enable synthesized UI audio'}
              aria-label="Toggle UI sound effects"
            >
              {sfxEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
              <span className="hide-sm">{sfxEnabled ? 'SFX ON' : 'SFX'}</span>
            </button>

            <button
              type="button"
              className="hud-cmd-btn"
              onClick={() => {
                soundFx.click();
                setPaletteOpen(true);
              }}
              aria-label="Open command palette"
            >
              <Command size={14} />
              <span>K</span>
            </button>
          </div>
        </div>
      </header>

      {/* Interactive Right Scroll Telemetry Rail */}
      <aside className="telemetry-rail" aria-label="Scroll sector navigation">
        <span className="rail-tag">{scrollVelLabel}</span>
        <div className="rail-nodes">
          {SECTORS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              className={`rail-node-dot ${activeSector === sec.id ? 'active' : ''}`}
              onClick={() => jumpToSection(sec.id)}
              title={sec.label}
              aria-label={`Jump to ${sec.label}`}
            />
          ))}
        </div>
        <div className="rail-track">
          <div className="rail-fill" style={{ height: `${scrollPercent}%` }} />
        </div>
        <span className="rail-val">{String(scrollPercent).padStart(3, '0')}%</span>
      </aside>

      <main id="top" className="main-container">
        {/* HERO COMMAND DECK */}
        <section className="hero-section">
          <div ref={heroLeftRef} className="hero-left">
            <div className="hero-eyebrow">
              <Sparkles size={14} />
              <ScrambleText
                text={`GITHUB.COM/${DEVELOPER_PROFILE.githubHandle.toUpperCase()} · ${DEVELOPER_PROFILE.institution.toUpperCase()}`}
              />
            </div>

            <h1 className="hero-title">
              <span className="word-clip">
                <span className="word-rise d1">Engineering Systems</span>
              </span>{' '}
              <span className="word-clip">
                <span className="word-rise d2">That Simulate,</span>
              </span>{' '}
              <span className="word-clip">
                <span className="word-rise d3 hero-gradient">Secure &amp; Ship.</span>
              </span>
            </h1>

            <p className="hero-headline-bio">{DEVELOPER_PROFILE.headline}</p>

            <p className="hero-subcopy">{DEVELOPER_PROFILE.tagline}</p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => jumpToSection('projects')}
              >
                Explore Flagships <ChevronRight size={16} />
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => jumpToSection('terminal')}
              >
                <Terminal size={15} /> Launch CLI Shell
              </button>
              <a
                href={DEVELOPER_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost-link"
              >
                <GitBranch size={15} /> @{DEVELOPER_PROFILE.githubHandle}
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div ref={heroRightRef} className="hero-right">
            <div className="identity-deck">
              <div className="hud-corner tl" />
              <div className="hud-corner tr" />
              <div className="hud-corner bl" />
              <div className="hud-corner br" />

              <div className="identity-top">
                <div className="avatar-orbit">
                  <ThemePortrait
                    polarity={polarity}
                    alt={`${DEVELOPER_PROFILE.displayName} portrait`}
                    className="avatar-img"
                  />
                  <span className="orbit-ring" />
                </div>
                <div className="identity-meta">
                  <div className="identity-badge-row">
                    <span className="live-dot" />
                    <span>MONOLITH NODE // ONLINE</span>
                  </div>
                  <h2>{DEVELOPER_PROFILE.displayName}</h2>
                  <p>
                    @{DEVELOPER_PROFILE.githubHandle} · alias <code>{DEVELOPER_PROFILE.githubDisplayAlias}</code>
                  </p>
                </div>
              </div>

              <div className="identity-stats-grid">
                {DEVELOPER_PROFILE.stats.map((st) => (
                  <div key={st.label} className="id-stat-box">
                    <span className="id-stat-val">{st.value}</span>
                    <span className="id-stat-lbl">{st.label}</span>
                    <span className="id-stat-hint">{st.hint}</span>
                  </div>
                ))}
              </div>

              <div className="identity-footer-bar">
                <Shield size={13} />
                <span>Scroll-Driven Telemetry · Live Deployments · Sandboxes</span>
              </div>
            </div>
          </div>
        </section>

        {/* SCROLL-LINKED KINETIC TICKER RIBBON */}
        <KineticRibbon />

        {/* DEVELOPER PROFILE & INTRODUCTION */}
        <section id="profile" className="section-block velocity-react">
          <ScrollReveal>
            <div className="section-header-single">
              <ScrambleText text="01 // DEVELOPER PROFILE" className="section-kicker" />
              <h2 className="section-title">About the Engineer</h2>
              <p className="section-desc">
                An introduction to my engineering mindset, academic background at {DEVELOPER_PROFILE.institution}, and
                the systems principles behind the projects below.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delayMs={70}>
            <ProfileSection
              polarity={polarity}
              onExploreProjects={() => jumpToSection('projects')}
              onJumpContact={() => jumpToSection('contact')}
            />
          </ScrollReveal>
        </section>

        {/* FLAGSHIP SYSTEMS GRID */}
        <section id="projects" className="section-block velocity-react">
          <ScrollReveal>
            <div className="section-header-flex">
              <div>
                <ScrambleText text="02 // CURATED FLAGSHIP SYSTEMS" className="section-kicker" />
                <h2 className="section-title">Selected High-Impact Engineering</h2>
                <p className="section-desc">
                  Strictly filtered from 16 GitHub repositories for production readiness, architectural depth, and
                  real-world impact. Open any dossier to test an interactive simulation of the system.
                </p>
              </div>

              <div className="filter-pills" role="tablist" aria-label="Filter projects by domain">
                {PROJECT_CATEGORIES.map((cat) => (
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
          </ScrollReveal>

          <div className="projects-grid">
            {filteredProjects.map((project, idx) => (
              <ScrollReveal key={project.id} delayMs={(idx % 2) * 90}>
                <article
                  className="project-card"
                  onMouseMove={handleCardPointerMove}
                  onMouseLeave={handleCardPointerLeave}
                  onClick={() => {
                    soundFx.openModal();
                    setSelectedProject(project);
                  }}
                >
                  <div className="card-spotlight" aria-hidden="true" />

                  <div className="card-topline">
                    <span className="card-code">
                      {project.code} · {project.year}
                    </span>
                    <span className="card-highlight">{project.highlightBadge}</span>
                  </div>

                  <ProjectVisualizer mode={project.simMode} />

                  <div className="card-content">
                    <div className="card-heading-row">
                      <div>
                        <span className="card-cat">{project.categoryLabel}</span>
                        <h3>{project.title}</h3>
                      </div>
                      <span className="status-pill">{project.status}</span>
                    </div>

                    <p className="card-subtitle">{project.subtitle}</p>
                    <p className="card-summary">{project.summary}</p>

                    <div className="card-metrics-strip">
                      {project.metrics.slice(0, 3).map((m) => (
                        <div key={m.label} className="mini-metric">
                          <span>{m.label}</span>
                          <strong>{m.value}</strong>
                        </div>
                      ))}
                    </div>

                    <div className="tech-chip-wrap">
                      {project.techStack.slice(0, 6).map((t) => (
                        <span key={t} className="tech-chip">
                          {t}
                        </span>
                      ))}
                      {project.techStack.length > 6 && (
                        <span className="tech-chip muted">+{project.techStack.length - 6}</span>
                      )}
                    </div>
                  </div>

                  <div className="card-actions" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      className="btn-card-primary"
                      onClick={() => {
                        soundFx.openModal();
                        setSelectedProject(project);
                      }}
                    >
                      <Layers size={14} /> Open System Dossier &amp; Sandbox
                    </button>
                    <div className="card-ext-links">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="icon-link-btn live"
                          title="Open live Vercel deployment"
                          aria-label={`${project.title} live deployment`}
                        >
                          <ExternalLink size={15} />
                          <span>Live</span>
                        </a>
                      )}
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="icon-link-btn"
                        title="View source on GitHub"
                        aria-label={`${project.title} GitHub repository`}
                      >
                        <GitBranch size={15} />
                      </a>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <p className="curation-footnote">
              <Shield size={13} /> Curation Scope: Excluded early coursework exercises, scratch prototypes, and empty
              sandboxes (<code>my-first-repo</code>, <code>OOPJaFi-proj</code>, <code>Activity-Submissions</code>,{' '}
              <code>aba</code>) while unifying <code>AGAPE-IIS</code>, <code>abaiis</code>, and{' '}
              <code>agape-showcase</code> into a single multi-generation case study.
            </p>
          </ScrollReveal>
        </section>

        {/* GITHUB TECH STACK TELEMETRY */}
        <section id="stack" className="section-block velocity-react">
          <ScrollReveal>
            <div className="section-header-single">
              <ScrambleText text="03 // GITHUB TECH STACK" className="section-kicker" />
              <h2 className="section-title">Tech Stack &amp; Repository Footprint</h2>
              <p className="section-desc">
                Synced directly from my repositories on GitHub (@{DEVELOPER_PROFILE.githubHandle})—spanning language
                byte ratios, core frameworks, spatial databases, mobile AI kits, and test/deployment tooling.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delayMs={80}>
            <TechStackSection
              onSelectProject={(proj) => {
                setSelectedProject(proj);
              }}
            />
          </ScrollReveal>
        </section>

        {/* SCROLL-DRIVEN ENGINEERING TRAJECTORY */}
        <section id="timeline" className="section-block">
          <ScrollReveal>
            <div className="section-header-single">
              <ScrambleText text="04 // ENGINEERING TRAJECTORY" className="section-kicker" />
              <h2 className="section-title">Rapid Evolution Across Domains</h2>
              <p className="section-desc">
                Scroll through the laser-tracked timeline from foundational OOP coursework to GIS simulation models,
                Next.js enterprise portals, Android FinTech POS systems, and upstream Go/React open-source patches.
              </p>
            </div>
          </ScrollReveal>

          <ScrollTimeline />
        </section>

        {/* INTERACTIVE SYSTEM SHELL */}
        <section id="terminal" className="section-block">
          <ScrollReveal>
            <div className="section-header-single">
              <ScrambleText text="05 // INTERACTIVE SYSTEM SHELL" className="section-kicker" />
              <h2 className="section-title">Query My Portfolio via CLI</h2>
              <p className="section-desc">
                Prefer keyboard exploration? Run commands directly below or press <code>Ctrl + K</code> anywhere on the
                site to jump to any project dossier, live demo, or toggle B&amp;W polarity.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delayMs={80}>
            <CommandTerminal
              onSelectProject={(proj) => {
                soundFx.openModal();
                setSelectedProject(proj);
              }}
              onChangePolarity={(pol) => {
                soundFx.click();
                setPolarity(pol);
              }}
              onToggleSfx={toggleSfx}
              onJumpSection={jumpToSection}
            />
          </ScrollReveal>
        </section>

        {/* SIGNAL UPLINK / CONTACT */}
        <section id="contact" className="section-block">
          <ScrollReveal>
            <div className="section-header-single">
              <ScrambleText text="06 // SIGNAL UPLINK" className="section-kicker" />
              <h2 className="section-title">Establish Connection</h2>
            </div>
          </ScrollReveal>
          <ScrollReveal delayMs={80}>
            <ContactUplink />
          </ScrollReveal>
        </section>
      </main>

      <footer className="hud-footer">
        <div className="footer-inner">
          <span>
            © 2026 {DEVELOPER_PROFILE.displayName} (<code>@{DEVELOPER_PROFILE.githubHandle}</code>) · Monochrome
            Kinetic Edition
          </span>
          <div className="footer-links">
            <a href={DEVELOPER_PROFILE.githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://mango-point-projects.vercel.app" target="_blank" rel="noreferrer">
              MangoPoint Live
            </a>
            <a href="https://pilibeach-black.vercel.app" target="_blank" rel="noreferrer">
              Pili Beach Live
            </a>
            <a href="https://agape-showcase.vercel.app" target="_blank" rel="noreferrer">
              AGAPE Showcase Live
            </a>
          </div>
        </div>
      </footer>

      <ProjectDossierModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={(proj) => {
          soundFx.openModal();
          setSelectedProject(proj);
        }}
        onJumpSection={jumpToSection}
        onChangePolarity={(pol) => {
          soundFx.click();
          setPolarity(pol);
        }}
      />
    </div>
  );
}

export default App;
