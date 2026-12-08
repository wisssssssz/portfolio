import type { ProjectItem } from '../data/portfolioData';

interface ProjectVisualizerProps {
  mode: ProjectItem['simMode'];
}

export function ProjectVisualizer({ mode }: ProjectVisualizerProps) {
  switch (mode) {
    case 'mangopoint': {
      const cells = [
        0.1, 0.2, 0.15, 0.3, 0.1, 0.1,
        0.2, 0.55, 0.85, 0.45, 0.2, 0.1,
        0.35, 0.9, 1.0, 0.72, 0.4, 0.15,
        0.15, 0.5, 0.68, 0.55, 0.28, 0.1,
      ];
      return (
        <div className="viz-frame viz-mangopoint" aria-hidden="true">
          <div className="viz-top-bar">
            <span className="viz-tag">CA-MODEL // v17</span>
            <span className="viz-status-ok">GATE: OPEN</span>
          </div>
          <div className="ca-mini-grid">
            {cells.map((v, i) => (
              <span
                key={i}
                className="ca-cell"
                style={{
                  opacity: 0.22 + v * 0.78,
                  background:
                    v > 0.75
                      ? 'var(--ink)'
                      : v > 0.4
                        ? 'var(--ink-mid)'
                        : 'rgba(var(--ink-rgb), 0.14)',
                  animationDelay: `${(i % 6) * 140}ms`,
                }}
              />
            ))}
          </div>
          <div className="viz-foot">
            <span>15m LOCAL BOUND</span>
            <span>OPEN-METEO LIVE</span>
          </div>
        </div>
      );
    }

    case 'agape':
      return (
        <div className="viz-frame viz-agape" aria-hidden="true">
          <div className="viz-top-bar">
            <span className="viz-tag">RBAC // FACE-API</span>
            <span className="viz-status-ok">JWT SIGNED</span>
          </div>
          <div className="agape-nodes">
            <div className="agape-hub">
              <div className="face-reticle">
                <span className="reticle-ring" />
                <span className="reticle-dot" />
              </div>
              <span className="hub-caption">BIO-AUTH</span>
            </div>
            <div className="role-pills">
              <span>ADMIN</span>
              <span>CLERK</span>
              <span>TEACHER</span>
              <span>GUARDIAN</span>
            </div>
          </div>
          <div className="viz-foot">
            <span>NEXT.JS 15 TS</span>
            <span>SUPABASE + DOCKER PG</span>
          </div>
        </div>
      );

    case 'zejios':
      return (
        <div className="viz-frame viz-zejios" aria-hidden="true">
          <div className="viz-top-bar">
            <span className="viz-tag">RPC // #POS-1024</span>
            <span className="viz-status-ok">QR Ph READY</span>
          </div>
          <div className="pos-flow">
            <div className="pos-step">
              <span className="pos-step-k">CART</span>
              <span className="pos-step-v">MVVM</span>
            </div>
            <span className="pos-arrow">→</span>
            <div className="pos-step active">
              <span className="pos-step-k">CHECKOUT</span>
              <span className="pos-step-v">ATOMIC</span>
            </div>
            <span className="pos-arrow">→</span>
            <div className="pos-step">
              <span className="pos-step-k">STOCK</span>
              <span className="pos-step-v">RECIPE</span>
            </div>
          </div>
          <div className="viz-foot">
            <span>KOTLIN TABLET</span>
            <span>PAYMONGO EDGE</span>
          </div>
        </div>
      );

    case 'gamotsek':
      return (
        <div className="viz-frame viz-gamotsek" aria-hidden="true">
          <div className="viz-top-bar">
            <span className="viz-tag">ML-KIT // OCR</span>
            <span className="viz-status-ok">EN / TL-PH</span>
          </div>
          <div className="ocr-stage">
            <div className="ocr-box">
              <span className="ocr-laser" />
              <span className="ocr-token">PARACETAMOL 500mg</span>
            </div>
            <div className="tts-wave">
              {[0.4, 0.8, 1, 0.6, 0.9, 0.5, 0.75, 0.35].map((h, i) => (
                <span
                  key={i}
                  className="wave-bar"
                  style={{ height: `${Math.round(h * 22)}px`, animationDelay: `${i * 90}ms` }}
                />
              ))}
            </div>
          </div>
          <div className="viz-foot">
            <span>SQLITE OFFLINE</span>
            <span>FLUTTER TTS</span>
          </div>
        </div>
      );

    case 'pilibeach':
      return (
        <div className="viz-frame viz-pili" aria-hidden="true">
          <div className="viz-top-bar">
            <span className="viz-tag">UTC+08:00 // PHT</span>
            <span className="viz-status-ok">VERCEL 200</span>
          </div>
          <div className="pili-timeline">
            <div className="pili-track">
              <span className="pili-seg seg-a">HABAGAT</span>
              <span className="pili-seg seg-b">XMAS</span>
            </div>
            <div className="pili-wave-svg">
              <svg viewBox="0 0 220 34" preserveAspectRatio="none">
                <path
                  className="wave-line-a"
                  d="M0,22 Q35,8 70,20 T140,16 T220,18"
                  fill="none"
                  stroke="var(--ink)"
                  strokeWidth="1.6"
                  opacity="0.9"
                />
                <path
                  className="wave-line-b"
                  d="M0,28 Q55,14 110,25 T220,24"
                  fill="none"
                  stroke="var(--ink-mid)"
                  strokeWidth="1.1"
                  opacity="0.55"
                />
              </svg>
            </div>
          </div>
          <div className="viz-foot">
            <span>CLOUDBEDS SYNC</span>
            <span>NODE TEST SUITE</span>
          </div>
        </div>
      );

    case 'opensource':
      return (
        <div className="viz-frame viz-oss" aria-hidden="true">
          <div className="viz-top-bar">
            <span className="viz-tag">UPSTREAM // OSS</span>
            <span className="viz-status-ok">GO + REACT</span>
          </div>
          <div className="oss-matrix">
            <div className="oss-row">
              <span className="oss-repo">binwiederhier/ntfy</span>
              <span className="oss-diff">+341 / -91</span>
            </div>
            <div className="oss-row">
              <span className="oss-repo">oppia/oppia</span>
              <span className="oss-diff">CI #22246</span>
            </div>
          </div>
          <div className="viz-foot">
            <span>SHARE TARGET GO</span>
            <span>PLAYWRIGHT E2E</span>
          </div>
        </div>
      );
  }
}
