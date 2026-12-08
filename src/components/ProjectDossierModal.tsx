import { useEffect, useState } from 'react';
import {
  Activity,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Layers,
  Play,
  RotateCcw,
  ShieldCheck,
  Terminal,
  Volume2,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { soundFx } from '../utils/soundFx';

interface ProjectDossierModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/* ----------------------------------------------------------
   Interactive Sandbox per Flagship Project
   ---------------------------------------------------------- */

function MangoPointSandbox() {
  const ROWS = 5;
  const COLS = 6;
  const initialGrid = () => {
    const g = Array(ROWS * COLS).fill(0);
    g[14] = 1; // Central source tree
    return g;
  };

  const [grid, setGrid] = useState<number[]>(initialGrid);
  const [hour, setHour] = useState(0);
  const [rainGate, setRainGate] = useState(false); // Rain suppresses Cecid flight
  const [twilightOpen, setTwilightOpen] = useState(true);
  const [bagged, setBagged] = useState(false);

  const toggleSource = (idx: number) => {
    soundFx.click();
    setGrid((prev) => prev.map((v, i) => (i === idx ? (v > 0 ? 0 : 1) : v)));
  };

  const stepHour = () => {
    soundFx.pulse();
    setHour((h) => h + 1);
    if (rainGate || !twilightOpen) return;

    setGrid((prev) => {
      const next = [...prev];
      const attenuation = bagged ? 0.3 : 1.0; // Bagging reduces incoming spread by 70%
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const idx = r * COLS + c;
          let neighborPressure = 0;
          const dirs = [
            [-1, 0], [1, 0], [0, -1], [0, 1],
            [-1, -1], [-1, 1], [1, -1], [1, 1],
          ];
          for (const [dr, dc] of dirs) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) {
              const dist = Math.hypot(dr, dc);
              neighborPressure += prev[nr * COLS + nc] * (dist > 1 ? 0.14 : 0.24);
            }
          }
          next[idx] = Math.min(1, Number((prev[idx] + neighborPressure * attenuation).toFixed(2)));
        }
      }
      return next;
    });
  };

  const reset = () => {
    soundFx.click();
    setGrid(initialGrid());
    setHour(0);
  };

  const infectedTrees = grid.filter((v) => v >= 0.35).length;

  return (
    <div className="sandbox-panel">
      <div className="sandbox-header">
        <div>
          <span className="sandbox-eyebrow">INTERACTIVE SANDBOX // CA-SIMULATOR</span>
          <h4>Orchard Pest Spread & Biological Gate Lab</h4>
        </div>
        <span className="sandbox-pill">t = +{hour}h</span>
      </div>
      <p className="sandbox-hint">
        Click any tree cell to toggle a Cecid Fly source, adjust weather &amp; bagging controls, then step the Cellular Automata model.
      </p>

      <div className="sandbox-controls-row">
        <button
          type="button"
          className={`gate-toggle ${twilightOpen ? 'on' : ''}`}
          onClick={() => {
            soundFx.click();
            setTwilightOpen((v) => !v);
          }}
        >
          Twilight Gate: {twilightOpen ? 'OPEN' : 'CLOSED'}
        </button>
        <button
          type="button"
          className={`gate-toggle ${rainGate ? 'warn' : ''}`}
          onClick={() => {
            soundFx.click();
            setRainGate((v) => !v);
          }}
        >
          Heavy Rain: {rainGate ? 'SUPPRESSED' : 'CLEAR'}
        </button>
        <button
          type="button"
          className={`gate-toggle ${bagged ? 'on' : ''}`}
          onClick={() => {
            soundFx.click();
            setBagged((v) => !v);
          }}
        >
          Fruit Bagging (-70%): {bagged ? 'ACTIVE' : 'OFF'}
        </button>
      </div>

      <div className="ca-interactive-grid" role="grid" aria-label="Orchard risk grid">
        {grid.map((risk, idx) => {
          const pct = Math.round(risk * 100);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => toggleSource(idx)}
              className="ca-interactive-cell"
              style={{
                borderColor: risk >= 0.7 ? 'var(--ink)' : risk >= 0.35 ? 'var(--border-glow)' : 'var(--border-subtle)',
                background:
                  risk >= 0.7
                    ? `rgba(var(--ink-rgb), ${0.32 + risk * 0.45})`
                    : risk > 0
                      ? `rgba(var(--ink-rgb), ${0.1 + risk * 0.28})`
                      : 'rgba(var(--ink-rgb), 0.03)',
              }}
              title={`Tree T-${idx + 1}: ${pct}% modeled risk`}
            >
              <span>T{idx + 1}</span>
              <strong>{pct}%</strong>
            </button>
          );
        })}
      </div>

      <div className="sandbox-actions">
        <button type="button" className="btn-primary-sm" onClick={stepHour}>
          <Play size={14} /> Step +1 Hour
        </button>
        <button type="button" className="btn-ghost-sm" onClick={reset}>
          <RotateCcw size={14} /> Reset Orchard
        </button>
        <span className="sandbox-readout">
          Trees ≥35% Risk: <strong>{infectedTrees}/{ROWS * COLS}</strong> · Gate:{' '}
          <strong>{rainGate || !twilightOpen ? 'BLOCKED' : 'ELIGIBLE'}</strong>
        </span>
      </div>
    </div>
  );
}

function AgapeSandbox() {
  const roles = {
    Admin: {
      route: '/admin/dashboard',
      caps: ['User & Role Provisioning', 'Biometric Face Profile Registry', 'Final Grade Override & Ledger Export'],
    },
    Clerk: {
      route: '/clerk/assessments',
      caps: ['PSA & Medical Requirement Review', 'Fee Assessment & Payment Posting', 'Registrar Queue Dispatch'],
    },
    Teacher: {
      route: '/teacher/grades',
      caps: ['Assigned Class Roster', 'Auto-Computed Final Grade Encoding', 'Daily Class Attendance Sheet'],
    },
    Guardian: {
      route: '/guardian/enrollment',
      caps: ['Multi-Step Enrollment Uploads', 'Student GWA & Report Card Viewer', 'Payment History & Receipt Audit'],
    },
  } as const;

  const [role, setRole] = useState<keyof typeof roles>('Admin');
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'verified'>('idle');

  const runScan = () => {
    soundFx.click();
    setScanState('scanning');
    setTimeout(() => {
      soundFx.pulse();
      setScanState('verified');
    }, 550);
  };

  return (
    <div className="sandbox-panel">
      <div className="sandbox-header">
        <div>
          <span className="sandbox-eyebrow">INTERACTIVE SANDBOX // RBAC &amp; BIOMETRICS</span>
          <h4>Role Isolation &amp; Face Attendance Probe</h4>
        </div>
        <span className="sandbox-pill">jose JWT</span>
      </div>

      <div className="sandbox-controls-row">
        {(Object.keys(roles) as (keyof typeof roles)[]).map((r) => (
          <button
            key={r}
            type="button"
            className={`gate-toggle ${role === r ? 'on' : ''}`}
            onClick={() => {
              soundFx.click();
              setRole(r);
            }}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="dossier-mini-card">
        <div className="mini-card-line">
          <span>Active Route Scope</span>
          <code>{roles[role].route}</code>
        </div>
        <ul className="mini-cap-list">
          {roles[role].caps.map((c) => (
            <li key={c}>
              <ShieldCheck size={14} /> {c}
            </li>
          ))}
        </ul>
      </div>

      <div className="sandbox-actions">
        <button type="button" className="btn-primary-sm" onClick={runScan}>
          <Activity size={14} /> Test /api/attendance/face/mark
        </button>
        <span className="sandbox-readout">
          {scanState === 'idle' && 'Awaiting descriptor probe...'}
          {scanState === 'scanning' && 'Matching 128-D face descriptor...'}
          {scanState === 'verified' && 'MATCH CONFIRMED (0.94 conf) · Attendance Logged'}
        </span>
      </div>
    </div>
  );
}

function ZejiosSandbox() {
  const menu = [
    { id: 'latte', name: 'Spanish Latte (16oz)', price: 145, beans: 18 },
    { id: 'matcha', name: 'Matcha Cloud', price: 165, beans: 0 },
    { id: 'toast', name: 'Brioche French Toast', price: 190, beans: 0 },
  ];

  const [cart, setCart] = useState<{ name: string; price: number; beans: number }[]>([menu[0]]);
  const [discount, setDiscount] = useState(false);
  const [orderNum, setOrderNum] = useState(1024);
  const [beansStock, setBeansStock] = useState(250);
  const [rpcLog, setRpcLog] = useState<string>('Ready for atomic Supabase RPC checkout.');

  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
  const total = discount ? Math.round(subtotal * 0.8) : subtotal;

  const addItem = (item: (typeof menu)[number]) => {
    soundFx.click();
    setCart((prev) => [...prev, item]);
  };

  const runCheckout = () => {
    if (cart.length === 0) return;
    soundFx.openModal();
    const usedBeans = cart.reduce((acc, i) => acc + i.beans, 0);
    const nextOrder = orderNum + 1;
    setOrderNum(nextOrder);
    setBeansStock((b) => Math.max(0, b - usedBeans));
    setRpcLog(
      `RPC process_checkout_order() → #POS-${nextOrder} | QR Ph ₱${total} | Deducted ${usedBeans}g Espresso Beans`,
    );
    setCart([]);
  };

  return (
    <div className="sandbox-panel">
      <div className="sandbox-header">
        <div>
          <span className="sandbox-eyebrow">INTERACTIVE SANDBOX // KOTLIN POS RPC</span>
          <h4>Cart → QR Ph → Atomic Stock Deduction</h4>
        </div>
        <span className="sandbox-pill">Beans: {beansStock}g</span>
      </div>

      <div className="sandbox-controls-row">
        {menu.map((item) => (
          <button key={item.id} type="button" className="gate-toggle" onClick={() => addItem(item)}>
            + {item.name} (₱{item.price})
          </button>
        ))}
      </div>

      <div className="dossier-mini-card">
        <div className="mini-card-line">
          <span>Cart Items ({cart.length})</span>
          <strong>₱{total}</strong>
        </div>
        <div className="mini-card-line">
          <span>PWD / Senior Citizen Discount (20%)</span>
          <button
            type="button"
            className={`gate-toggle ${discount ? 'on' : ''}`}
            onClick={() => {
              soundFx.click();
              setDiscount((d) => !d);
            }}
          >
            {discount ? 'APPLIED (-20%)' : 'NONE'}
          </button>
        </div>
        <code className="rpc-trace">{rpcLog}</code>
      </div>

      <div className="sandbox-actions">
        <button type="button" className="btn-primary-sm" onClick={runCheckout} disabled={cart.length === 0}>
          <CheckCircle2 size={14} /> Execute Checkout RPC
        </button>
        <button
          type="button"
          className="btn-ghost-sm"
          onClick={() => {
            soundFx.click();
            setCart([menu[0]]);
            setBeansStock(250);
          }}
        >
          <RotateCcw size={14} /> Reset
        </button>
      </div>
    </div>
  );
}

function GamotSekSandbox() {
  const meds = [
    {
      name: 'Paracetamol (Biogesic 500mg)',
      ocrTokens: ['PARACETAMOL', '500mg', 'TABLET', 'FEVER'],
      en: 'Dosage: 1–2 tablets every 4–6 hours. Max 4g/day. Avoid excess alcohol.',
      tl: 'Dosis: 1–2 tableta bawat 4–6 na oras. Huwag lalampas sa 4g sa isang araw.',
    },
    {
      name: 'Cetirizine (10mg)',
      ocrTokens: ['CETIRIZINE', '10mg', 'ALLERGY', 'NON-DROWSY'],
      en: 'Dosage: 1 tablet once daily for allergic rhinitis. Caution when driving.',
      tl: 'Dosis: 1 tableta isang beses kada araw para sa allergy. Mag-ingat sa pagmamaneho.',
    },
  ];

  const [selected, setSelected] = useState(0);
  const [lang, setLang] = useState<'en' | 'tl'>('en');

  const med = meds[selected];

  const speakPreview = () => {
    soundFx.pulse();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(lang === 'en' ? med.en : med.tl);
      utter.lang = lang === 'en' ? 'en-US' : 'tl-PH';
      utter.rate = 0.95;
      window.speechSynthesis.speak(utter);
    }
  };

  return (
    <div className="sandbox-panel">
      <div className="sandbox-header">
        <div>
          <span className="sandbox-eyebrow">INTERACTIVE SANDBOX // ML KIT + TTS</span>
          <h4>Bilingual OCR Medicine Scanner</h4>
        </div>
        <span className="sandbox-pill">{lang === 'en' ? 'en-US' : 'tl-PH'}</span>
      </div>

      <div className="sandbox-controls-row">
        {meds.map((m, idx) => (
          <button
            key={m.name}
            type="button"
            className={`gate-toggle ${selected === idx ? 'on' : ''}`}
            onClick={() => {
              soundFx.click();
              setSelected(idx);
            }}
          >
            Scan: {m.name.split(' ')[0]}
          </button>
        ))}
        <button
          type="button"
          className="gate-toggle on"
          onClick={() => {
            soundFx.click();
            setLang((l) => (l === 'en' ? 'tl' : 'en'));
          }}
        >
          Voice: {lang === 'en' ? 'English → Tagalog' : 'Tagalog → English'}
        </button>
      </div>

      <div className="dossier-mini-card">
        <div className="token-row">
          {med.ocrTokens.map((t) => (
            <span key={t} className="ocr-chip">
              {t}
            </span>
          ))}
        </div>
        <p className="tts-preview-text">{lang === 'en' ? med.en : med.tl}</p>
      </div>

      <div className="sandbox-actions">
        <button type="button" className="btn-primary-sm" onClick={speakPreview}>
          <Volume2 size={14} /> Speak Readout ({lang.toUpperCase()})
        </button>
      </div>
    </div>
  );
}

function PiliBeachSandbox() {
  const presets = [
    { label: 'Jun 30 (Pre-Habagat)', iso: '2026-06-30T23:59:00+08:00' },
    { label: 'Aug 15 (Habagat Window)', iso: '2026-08-15T12:00:00+08:00' },
    { label: 'Nov 15 (Both Active)', iso: '2026-11-15T14:00:00+08:00' },
    { label: 'Dec 25 (Christmas Offer)', iso: '2026-12-25T09:00:00+08:00' },
    { label: 'Jan 01 2027 (Expired)', iso: '2027-01-01T00:00:00+08:00' },
  ];

  const [idx, setIdx] = useState(2);
  const ts = new Date(presets[idx].iso).getTime();
  const habagatActive =
    ts >= Date.parse('2026-07-01T00:00:00+08:00') && ts < Date.parse('2026-12-01T00:00:00+08:00');
  const xmasActive =
    ts >= Date.parse('2026-11-01T00:00:00+08:00') && ts < Date.parse('2027-01-01T00:00:00+08:00');

  return (
    <div className="sandbox-panel">
      <div className="sandbox-header">
        <div>
          <span className="sandbox-eyebrow">INTERACTIVE SANDBOX // js/promotions.js</span>
          <h4>+08:00 PHT Campaign Window Evaluator</h4>
        </div>
        <span className="sandbox-pill">FAIL-CLOSED</span>
      </div>

      <div className="sandbox-controls-row">
        {presets.map((p, i) => (
          <button
            key={p.label}
            type="button"
            className={`gate-toggle ${idx === i ? 'on' : ''}`}
            onClick={() => {
              soundFx.click();
              setIdx(i);
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="dossier-mini-card">
        <div className="mini-card-line">
          <span>Evaluated PHT Instant</span>
          <code>{presets[idx].iso}</code>
        </div>
        <div className="mini-card-line">
          <span>Habagat Season (Jul 1 – Nov 30)</span>
          <strong className={habagatActive ? 'text-ok' : 'text-dim'}>
            {habagatActive ? 'ACTIVE PROMO' : 'HIDDEN (Fallback Rates)'}
          </strong>
        </div>
        <div className="mini-card-line">
          <span>Christmas Celebration (Nov 1 – Dec 31)</span>
          <strong className={xmasActive ? 'text-ok' : 'text-dim'}>
            {xmasActive ? 'ACTIVE PROMO' : 'HIDDEN (Fallback Rates)'}
          </strong>
        </div>
      </div>
    </div>
  );
}

function OpenSourceSandbox() {
  const sampleMsgs = [
    { id: 1, title: 'MangoPoint Alert', msg: 'Cecid twilight gate open in Orchard A', tags: ['weather', 'warning'] },
    { id: 2, title: 'Docker Backup', msg: 'PostgreSQL snapshot synced to Supabase', tags: ['devops', 'postgres'] },
    { id: 3, title: 'Android Share Draft', msg: 'Shared URL ready from PWA share target', tags: ['pwa', 'android'] },
  ];

  const [query, setQuery] = useState('');
  const [shared, setShared] = useState(false);

  const filtered = sampleMsgs.filter((m) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      m.title.toLowerCase().includes(q) ||
      m.msg.toLowerCase().includes(q) ||
      m.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div className="sandbox-panel">
      <div className="sandbox-header">
        <div>
          <span className="sandbox-eyebrow">INTERACTIVE SANDBOX // ntfy PRs</span>
          <h4>Multi-Field Notification Search &amp; Share Target</h4>
        </div>
        <span className="sandbox-pill">ActionBar.jsx</span>
      </div>

      <div className="oss-search-wrap">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter titles, messages, or tags (try: pwa, postgres, weather)..."
          className="oss-search-input"
        />
        <button
          type="button"
          className="btn-ghost-sm"
          onClick={() => {
            soundFx.click();
            setShared((s) => !s);
          }}
        >
          {shared ? 'Hide Go Draft' : 'Simulate Android Share'}
        </button>
      </div>

      <div className="dossier-mini-card">
        {shared && (
          <code className="rpc-trace">
            POST /_share (Go server_web.go) → Draft title=&quot;Shared Link&quot; injected into React composer
          </code>
        )}
        {filtered.map((m) => (
          <div key={m.id} className="oss-notif-item">
            <div>
              <strong>{m.title}</strong>
              <p>{m.msg}</p>
            </div>
            <div className="token-row">
              {m.tags.map((t) => (
                <span key={t} className="ocr-chip">
                  #{t}
                </span>
              ))}
            </div>
          </div>
        ))}
        {filtered.length === 0 && <p className="sandbox-hint">No matching notifications in stream.</p>}
      </div>
    </div>
  );
}

export function ProjectDossierModal({ project, onClose }: ProjectDossierModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="dossier-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
      onClick={onClose}
    >
      <div className="dossier-shell" onClick={(e) => e.stopPropagation()}>
        <div className="dossier-topbar">
          <div className="dossier-breadcrumbs">
            <Terminal size={15} />
            <span>SYSTEM DOSSIER // {project.code}</span>
            <span className="status-chip">{project.status}</span>
          </div>
          <button type="button" className="dossier-close" onClick={onClose} aria-label="Close dossier">
            <X size={18} />
            <span>ESC</span>
          </button>
        </div>

        <div className="dossier-body">
          <div className="dossier-left">
            <div className="dossier-title-block">
              <span className="dossier-subtitle">{project.categoryLabel} · {project.year}</span>
              <h2 id="dossier-title">{project.title}</h2>
              <p className="dossier-lead">{project.subtitle}</p>
              <p className="dossier-summary">{project.summary}</p>
            </div>

            <div className="dossier-metrics-grid">
              {project.metrics.map((m) => (
                <div key={m.label} className="metric-box">
                  <span>{m.label}</span>
                  <strong>{m.value}</strong>
                </div>
              ))}
            </div>

            <div className="dossier-section">
              <h3>
                <Layers size={15} /> System Architecture Layers
              </h3>
              <div className="arch-list">
                {project.architecture.map((a) => (
                  <div key={a.layer} className="arch-item">
                    <span className="arch-layer">{a.layer}</span>
                    <span className="arch-detail">{a.detail}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="dossier-section">
              <h3>
                <GitBranch size={15} /> Verified Engineering Highlights
              </h3>
              <ul className="impact-list">
                {project.engineeringImpact.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="dossier-right">
            {project.simMode === 'mangopoint' && <MangoPointSandbox />}
            {project.simMode === 'agape' && <AgapeSandbox />}
            {project.simMode === 'zejios' && <ZejiosSandbox />}
            {project.simMode === 'gamotsek' && <GamotSekSandbox />}
            {project.simMode === 'pilibeach' && <PiliBeachSandbox />}
            {project.simMode === 'opensource' && <OpenSourceSandbox />}

            <div className="dossier-section">
              <h3>Verified Stack &amp; Tooling</h3>
              <div className="tech-chip-wrap">
                {project.techStack.map((tech) => (
                  <span key={tech} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="dossier-links">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <ExternalLink size={16} /> Launch Live Deployment
                </a>
              )}
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className={project.liveUrl ? 'btn-secondary' : 'btn-primary'}
              >
                <GitBranch size={16} /> Inspect GitHub Repository
              </a>
              {project.secondaryRepoUrl && (
                <a
                  href={project.secondaryRepoUrl.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <ExternalLink size={16} /> {project.secondaryRepoUrl.label}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
