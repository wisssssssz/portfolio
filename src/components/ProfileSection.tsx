import { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, Cpu, GitBranch, MapPin, ShieldCheck, User } from 'lucide-react';
import { DEVELOPER_PROFILE, PROFILE_INTRODUCTION, type PolarityTheme } from '../data/portfolioData';
import { soundFx } from '../utils/soundFx';
import { ThemePortrait } from './ThemePortrait';

interface ProfileSectionProps {
  polarity: PolarityTheme;
  onExploreProjects: () => void;
  onJumpContact: () => void;
}

export function ProfileSection({ polarity, onExploreProjects, onJumpContact }: ProfileSectionProps) {
  const [activeLensId, setActiveLensId] = useState<'builder' | 'systems' | 'field'>('builder');
  const currentLens =
    PROFILE_INTRODUCTION.lenses.find((l) => l.id === activeLensId) ?? PROFILE_INTRODUCTION.lenses[0];

  return (
    <div className="profile-layout">
      {/* Left Identity Dossier Frame */}
      <div className="profile-dossier-card">
        <div className="hud-corner tl" />
        <div className="hud-corner tr" />
        <div className="hud-corner bl" />
        <div className="hud-corner br" />

        <div className="profile-portrait-row">
          <div className="profile-avatar-frame">
            <ThemePortrait
              polarity={polarity}
              alt={`${DEVELOPER_PROFILE.displayName} profile portrait`}
              className="profile-avatar-lg"
            />
            <span className="profile-scan-line" aria-hidden="true" />
          </div>
          <div className="profile-id-meta">
            <span className="profile-tag">
              <User size={12} /> DOSSIER // SUBJECT
            </span>
            <h3>{PROFILE_INTRODUCTION.greeting}</h3>
            <p className="profile-role-line">{PROFILE_INTRODUCTION.roleLine}</p>
            <div className="profile-location-pill">
              <MapPin size={12} /> {DEVELOPER_PROFILE.location}
            </div>
          </div>
        </div>

        <p className="profile-short-summary">{PROFILE_INTRODUCTION.shortSummary}</p>

        <div className="profile-spec-table">
          {PROFILE_INTRODUCTION.specs.map((row) => (
            <div key={row.label} className="spec-row">
              <span className="spec-key">{row.label}</span>
              <span className="spec-val">{row.value}</span>
            </div>
          ))}
        </div>

        <div className="profile-card-actions">
          <button
            type="button"
            className="btn-primary-sm"
            onClick={() => {
              soundFx.click();
              onExploreProjects();
            }}
          >
            View Flagship Work <ArrowRight size={14} />
          </button>
          <button
            type="button"
            className="btn-ghost-sm"
            onClick={() => {
              soundFx.click();
              onJumpContact();
            }}
          >
            Connect with Me
          </button>
          <a
            href={DEVELOPER_PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost-sm"
          >
            <GitBranch size={13} /> GitHub
          </a>
        </div>
      </div>

      {/* Right Interactive Bio Lenses & Engineering Pillars */}
      <div className="profile-narrative-col">
        <div className="profile-lens-panel">
          <div className="lens-header">
            <span className="lens-eyebrow">
              <Compass size={13} /> PERSPECTIVE SELECTOR
            </span>
            <div className="lens-tabs" role="tablist" aria-label="Introduction perspective">
              {PROFILE_INTRODUCTION.lenses.map((lens) => (
                <button
                  key={lens.id}
                  type="button"
                  role="tab"
                  aria-selected={activeLensId === lens.id}
                  className={`lens-tab ${activeLensId === lens.id ? 'active' : ''}`}
                  onClick={() => {
                    soundFx.click();
                    setActiveLensId(lens.id);
                  }}
                >
                  {lens.label}
                </button>
              ))}
            </div>
          </div>

          <div key={currentLens.id} className="lens-body">
            <h4>{currentLens.headline}</h4>
            {currentLens.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="tech-chip-wrap">
              {currentLens.tags.map((tag) => (
                <span key={tag} className="tech-chip">
                  <CheckCircle2 size={11} /> {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="profile-pillars-grid">
          {PROFILE_INTRODUCTION.pillars.map((pillar) => (
            <div key={pillar.code} className="pillar-card">
              <div className="pillar-top">
                <span className="pillar-code">PRINCIPLE // {pillar.code}</span>
                {pillar.code === '02' ? <ShieldCheck size={14} /> : <Cpu size={14} />}
              </div>
              <h5>{pillar.title}</h5>
              <p>{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
