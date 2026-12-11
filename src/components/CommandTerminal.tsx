import { useEffect, useRef, useState } from 'react';
import { Command, CornerDownLeft, Search, Terminal, X } from 'lucide-react';
import {
  DEVELOPER_PROFILE,
  FLAGSHIP_PROJECTS,
  SKILL_DOMAINS,
  type PolarityTheme,
  type ProjectItem,
} from '../data/portfolioData';
import { soundFx } from '../utils/soundFx';

interface CommandTerminalProps {
  onSelectProject: (project: ProjectItem) => void;
  onChangePolarity: (polarity: PolarityTheme) => void;
  onToggleSfx: () => boolean;
  onJumpSection: (id: string) => void;
}

interface LogLine {
  id: number;
  type: 'input' | 'output' | 'accent';
  text: string;
}

const QUICK_COMMANDS = ['whoami', 'projects', 'inspect mangopoint', 'stack', 'live', 'polarity invert', 'help'];

export function CommandTerminal({
  onSelectProject,
  onChangePolarity,
  onToggleSfx,
  onJumpSection,
}: CommandTerminalProps) {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<LogLine[]>([
    {
      id: 1,
      type: 'accent',
      text: 'MONOLITH.CLI v3.0 // Connected to github.com/wisssssssz (6 flagship systems indexed)',
    },
    {
      id: 2,
      type: 'output',
      text: 'Type "help" or select a quick command below to inspect repos, live URLs, or invert B&W polarity.',
    },
  ]);

  const outputRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const appendLines = (newLines: Omit<LogLine, 'id'>[]) => {
    setLines((prev) => {
      const base = prev.length ? prev[prev.length - 1].id + 1 : 1;
      return [...prev, ...newLines.map((l, idx) => ({ ...l, id: base + idx }))];
    });
  };

  const executeCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    soundFx.click();

    const lower = cmd.toLowerCase();
    const parts = lower.split(/\s+/);
    const base = parts[0];
    const arg = parts.slice(1).join(' ');

    if (base === 'clear') {
      setLines([]);
      setInput('');
      return;
    }

    const out: Omit<LogLine, 'id'>[] = [{ type: 'input', text: `wisssssssz@monolith:~$ ${cmd}` }];

    if (base === 'help') {
      out.push(
        { type: 'accent', text: 'Available commands:' },
        { type: 'output', text: '  whoami                    — developer identity & verified stats' },
        { type: 'output', text: '  projects                  — list the 6 flagship repositories' },
        { type: 'output', text: '  inspect <name>            — launch sandbox (mangopoint, agape, zejios, gamotsek, pilibeach, opensource)' },
        { type: 'output', text: '  live                      — display verified HTTP 200 Vercel URLs' },
        { type: 'output', text: '  stack                     — print core technical domains' },
        { type: 'output', text: '  polarity <noir|invert>    — switch Black/White polarity mode' },
        { type: 'output', text: '  sfx                       — toggle synthesized audio cues' },
        { type: 'output', text: '  profile                   — jump to About / Developer Profile section' },
        { type: 'output', text: '  contact | clear           — jump to contact uplink or clear console' },
      );
    } else if (base === 'whoami') {
      out.push(
        { type: 'accent', text: `${DEVELOPER_PROFILE.displayName} (@${DEVELOPER_PROFILE.githubHandle} / ${DEVELOPER_PROFILE.githubDisplayAlias})` },
        { type: 'output', text: `Role: ${DEVELOPER_PROFILE.headline}` },
        { type: 'output', text: `Base: ${DEVELOPER_PROFILE.institution} · ${DEVELOPER_PROFILE.location}` },
        { type: 'output', text: `Mail: ${DEVELOPER_PROFILE.email}` },
      );
    } else if (base === 'projects') {
      FLAGSHIP_PROJECTS.forEach((p) => {
        out.push({
          type: 'output',
          text: `  [${p.code}] ${p.title.padEnd(22, ' ')} | ${p.status.padEnd(18, ' ')} | ${p.categoryLabel}`,
        });
      });
      out.push({ type: 'accent', text: 'Tip: run "inspect mangopoint" or "inspect zejios" to launch its interactive lab.' });
    } else if (base === 'live') {
      FLAGSHIP_PROJECTS.filter((p) => p.liveUrl).forEach((p) => {
        out.push({ type: 'output', text: `  • ${p.title}: ${p.liveUrl}` });
      });
    } else if (base === 'stack') {
      SKILL_DOMAINS.forEach((s) => {
        out.push({ type: 'output', text: `  [${s.code}] ${s.name}: ${s.technologies.join(', ')}` });
      });
    } else if (base === 'inspect') {
      const target = FLAGSHIP_PROJECTS.find(
        (p) =>
          p.id.includes(arg) ||
          p.title.toLowerCase().includes(arg) ||
          p.code.toLowerCase() === arg,
      );
      if (target && arg) {
        out.push({ type: 'accent', text: `Opening dossier & simulator for ${target.title}...` });
        setTimeout(() => onSelectProject(target), 150);
      } else {
        out.push({
          type: 'output',
          text: 'Project not matched. Try: inspect mangopoint | agape | zejios | gamotsek | pilibeach | opensource',
        });
      }
    } else if (base === 'polarity' || base === 'theme') {
      if (arg === 'noir' || arg === 'dark') {
        onChangePolarity('noir');
        out.push({ type: 'accent', text: 'Theme switched to DARK (Noir + Black Suit portrait).' });
      } else if (arg === 'invert' || arg === 'light') {
        onChangePolarity('invert');
        out.push({ type: 'accent', text: 'Theme switched to LIGHT (Invert + White Suit portrait).' });
      } else {
        out.push({ type: 'output', text: 'Usage: polarity <dark | light>' });
      }
    } else if (base === 'sfx') {
      const state = onToggleSfx();
      out.push({ type: 'accent', text: `Audio synthesizer ${state ? 'ENABLED' : 'MUTED'}.` });
    } else if (base === 'profile') {
      onJumpSection('profile');
      out.push({ type: 'accent', text: 'Routing viewport to Developer Profile...' });
    } else if (base === 'contact') {
      onJumpSection('contact');
      out.push({ type: 'accent', text: 'Routing viewport to Signal Uplink...' });
    } else {
      out.push({ type: 'output', text: `Unknown command "${cmd}". Type "help" for available commands.` });
    }

    appendLines(out);
    setInput('');
  };

  return (
    <div className="terminal-card">
      <div className="terminal-chrome">
        <div className="terminal-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="terminal-title">
          <Terminal size={13} /> INTERACTIVE_SYSTEM_SHELL // @wisssssssz
        </span>
        <span className="terminal-kbd">CTRL + K PALETTE</span>
      </div>

      <div ref={outputRef} className="terminal-output" aria-live="polite">
        {lines.map((line) => (
          <div key={line.id} className={`terminal-line line-${line.type}`}>
            {line.text}
          </div>
        ))}
      </div>

      <div className="terminal-quick-chips">
        {QUICK_COMMANDS.map((cmd) => (
          <button key={cmd} type="button" className="quick-cmd-chip" onClick={() => executeCommand(cmd)}>
            {cmd}
          </button>
        ))}
      </div>

      <form
        className="terminal-input-row"
        onSubmit={(e) => {
          e.preventDefault();
          executeCommand(input);
        }}
      >
        <span className="terminal-prompt">&gt;_</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Enter command (e.g. "inspect mangopoint", "projects", "polarity invert")...'
          aria-label="Interactive portfolio terminal command input"
        />
        <button type="submit" className="terminal-submit" aria-label="Run command">
          <CornerDownLeft size={15} />
        </button>
      </form>
    </div>
  );
}

/* ----------------------------------------------------------
   Global Ctrl+K / Cmd+K Quick Command Palette
   ---------------------------------------------------------- */

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onJumpSection: (id: string) => void;
  onChangePolarity: (polarity: PolarityTheme) => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onJumpSection,
  onChangePolarity,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  if (!open) return null;

  const q = query.trim().toLowerCase();

  const actions = [
    ...FLAGSHIP_PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'FLAGSHIP DOSSIERS',
      label: `${p.code} · ${p.title}`,
      hint: p.subtitle,
      run: () => onSelectProject(p),
    })),
    {
      id: 'sec-profile',
      group: 'NAVIGATION',
      label: 'Jump to Developer Profile (About Me)',
      hint: '#profile',
      run: () => onJumpSection('profile'),
    },
    {
      id: 'sec-projects',
      group: 'NAVIGATION',
      label: 'Jump to Flagship Systems Grid',
      hint: '#projects',
      run: () => onJumpSection('projects'),
    },
    {
      id: 'sec-stack',
      group: 'NAVIGATION',
      label: 'Jump to GitHub Tech Stack & Languages',
      hint: '#stack',
      run: () => onJumpSection('stack'),
    },
    {
      id: 'sec-timeline',
      group: 'NAVIGATION',
      label: 'Jump to Engineering Trajectory',
      hint: '#timeline',
      run: () => onJumpSection('timeline'),
    },
    {
      id: 'sec-terminal',
      group: 'NAVIGATION',
      label: 'Jump to Interactive System Shell',
      hint: '#terminal',
      run: () => onJumpSection('terminal'),
    },
    {
      id: 'sec-contact',
      group: 'NAVIGATION',
      label: 'Jump to Signal Uplink & Contact',
      hint: '#contact',
      run: () => onJumpSection('contact'),
    },
    {
      id: 'pol-noir',
      group: 'MONOCHROME POLARITY',
      label: 'Switch to Noir Void (Black / White)',
      hint: 'Deep obsidian black',
      run: () => onChangePolarity('noir'),
    },
    {
      id: 'pol-invert',
      group: 'MONOCHROME POLARITY',
      label: 'Switch to Inverted Paper (White / Black)',
      hint: 'High-contrast stark white',
      run: () => onChangePolarity('invert'),
    },
  ].filter(
    (item) =>
      !q ||
      item.label.toLowerCase().includes(q) ||
      item.hint.toLowerCase().includes(q) ||
      item.group.toLowerCase().includes(q),
  );

  return (
    <div className="palette-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Quick command palette">
      <div className="palette-box" onClick={(e) => e.stopPropagation()}>
        <div className="palette-search">
          <Search size={16} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, jump to sectors, or invert B&W polarity..."
          />
          <button type="button" onClick={onClose} className="palette-close" aria-label="Close palette">
            <X size={16} />
          </button>
        </div>

        <div className="palette-list">
          {actions.map((item) => (
            <button
              key={item.id}
              type="button"
              className="palette-item"
              onClick={() => {
                soundFx.click();
                item.run();
                onClose();
              }}
            >
              <div>
                <span className="palette-group">{item.group}</span>
                <strong>{item.label}</strong>
              </div>
              <span className="palette-hint">{item.hint}</span>
            </button>
          ))}
          {actions.length === 0 && <div className="palette-empty">No matching actions or dossiers.</div>}
        </div>

        <div className="palette-footer">
          <span>
            <Command size={12} /> + K to toggle
          </span>
          <span>ESC to dismiss</span>
        </div>
      </div>
    </div>
  );
}
