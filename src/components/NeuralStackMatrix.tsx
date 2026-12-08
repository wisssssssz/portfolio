import { useState } from 'react';
import { ArrowUpRight, Cpu } from 'lucide-react';
import { FLAGSHIP_PROJECTS, SKILL_DOMAINS, type ProjectItem } from '../data/portfolioData';
import { soundFx } from '../utils/soundFx';

interface NeuralStackMatrixProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function NeuralStackMatrix({ onSelectProject }: NeuralStackMatrixProps) {
  const [activeDomainId, setActiveDomainId] = useState<string>(SKILL_DOMAINS[0].id);

  return (
    <div className="stack-matrix-grid">
      {SKILL_DOMAINS.map((domain) => {
        const isActive = activeDomainId === domain.id;
        const linkedProjects = FLAGSHIP_PROJECTS.filter((p) =>
          domain.relatedProjectIds.includes(p.id),
        );

        return (
          <div
            key={domain.id}
            className={`stack-domain-card ${isActive ? 'is-active' : ''}`}
            onMouseEnter={() => setActiveDomainId(domain.id)}
            onClick={() => {
              soundFx.click();
              setActiveDomainId(domain.id);
            }}
          >
            <div className="domain-head">
              <span className="domain-code">
                <Cpu size={13} /> {domain.code}
              </span>
              <span className="domain-level">{domain.levelLabel}</span>
            </div>

            <h3>{domain.name}</h3>
            <p className="domain-summary">{domain.summary}</p>

            <div className="tech-chip-wrap">
              {domain.technologies.map((tech) => (
                <span key={tech} className="tech-chip">
                  {tech}
                </span>
              ))}
            </div>

            <div className="domain-links">
              <span className="domain-links-label">Deployed in:</span>
              <div className="domain-project-pills">
                {linkedProjects.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    className="domain-project-pill"
                    onClick={(e) => {
                      e.stopPropagation();
                      soundFx.openModal();
                      onSelectProject(proj);
                    }}
                  >
                    {proj.title} <ArrowUpRight size={12} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
