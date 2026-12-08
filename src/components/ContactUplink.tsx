import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Mail, Radio, Send } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../data/portfolioData';
import { soundFx } from '../utils/soundFx';

export function ContactUplink() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('Engineering Collaboration / Project Inquiry');
  const [message, setMessage] = useState('');
  const [transmitted, setTransmitted] = useState(false);

  const copyEmail = async () => {
    soundFx.click();
    try {
      await navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) return;
    soundFx.openModal();
    setTransmitted(true);
  };

  const mailtoHref = `mailto:${DEVELOPER_PROFILE.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(
    `From: ${senderName || 'Visitor'} (${senderEmail || 'no-email-provided'})\n\n${message}`,
  )}`;

  return (
    <div className="uplink-grid">
      <div className="uplink-info-card">
        <div className="uplink-badge">
          <Radio size={14} className="pulse-icon" /> SIGNAL UPLINK // OPEN FOR COLLABORATION
        </div>
        <h3>Ready to build high-impact software together.</h3>
        <p>
          Whether you are recruiting for full-stack / backend engineering, looking for a technical collaborator on GIS,
          mobile AI, or web platforms, or reviewing my open-source work—reach out directly.
        </p>

        <div className="uplink-channels">
          <div className="channel-box">
            <div>
              <span className="channel-label">ACADEMIC &amp; DIRECT EMAIL</span>
              <strong className="channel-val">{DEVELOPER_PROFILE.email}</strong>
            </div>
            <button type="button" className="btn-ghost-sm" onClick={copyEmail}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <a
            href={DEVELOPER_PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="channel-box channel-link"
          >
            <div>
              <span className="channel-label">GITHUB PROFILE</span>
              <strong className="channel-val">github.com/{DEVELOPER_PROFILE.githubHandle}</strong>
            </div>
            <ExternalLink size={16} />
          </a>

          <div className="channel-box">
            <div>
              <span className="channel-label">AFFILIATION &amp; TIMEZONE</span>
              <strong className="channel-val">
                {DEVELOPER_PROFILE.institution} · {DEVELOPER_PROFILE.location}
              </strong>
            </div>
            <Mail size={16} />
          </div>
        </div>
      </div>

      <form className="uplink-form-card" onSubmit={handleSubmit}>
        <div className="form-header-row">
          <span>DIRECT TRANSMISSION PACKET</span>
          <code>STATUS: {transmitted ? 'STAGED' : 'READY'}</code>
        </div>

        <div className="form-row-two">
          <label className="hud-field">
            <span>Sender Name</span>
            <input
              type="text"
              required
              value={senderName}
              onChange={(e) => {
                setSenderName(e.target.value);
                setTransmitted(false);
              }}
              placeholder="Alex Rivera"
            />
          </label>
          <label className="hud-field">
            <span>Return Email</span>
            <input
              type="email"
              value={senderEmail}
              onChange={(e) => {
                setSenderEmail(e.target.value);
                setTransmitted(false);
              }}
              placeholder="alex@company.com"
            />
          </label>
        </div>

        <label className="hud-field">
          <span>Topic / Signal Subject</span>
          <input
            type="text"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              setTransmitted(false);
            }}
          />
        </label>

        <label className="hud-field">
          <span>Payload Message</span>
          <textarea
            rows={4}
            required
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setTransmitted(false);
            }}
            placeholder="Tell me about the role, system architecture, or project idea..."
          />
        </label>

        <div className="form-actions-row">
          <button type="submit" className="btn-primary">
            <Send size={15} /> Stage Transmission
          </button>
          <a href={mailtoHref} className="btn-secondary">
            <Mail size={15} /> Open in Mail Client
          </a>
        </div>

        {transmitted && (
          <div className="transmission-ack" role="status">
            Packet staged for <strong>{DEVELOPER_PROFILE.email}</strong>. Click &ldquo;Open in Mail Client&rdquo; to
            dispatch via your local mailer, or copy the address directly.
          </div>
        )}
      </form>
    </div>
  );
}
