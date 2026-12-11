import type { SVGProps } from 'react';

export type TechIconKey =
  | 'python'
  | 'fastapi'
  | 'typescript'
  | 'javascript'
  | 'react'
  | 'nextjs'
  | 'vite'
  | 'kotlin'
  | 'android'
  | 'flutter'
  | 'dart'
  | 'go'
  | 'php'
  | 'postgresql'
  | 'supabase'
  | 'docker'
  | 'playwright'
  | 'vercel'
  | 'tailscale'
  | 'gemini'
  | 'mlkit'
  | 'maplibre'
  | 'htmlcss'
  | 'git';

interface TechAppIconProps extends SVGProps<SVGSVGElement> {
  icon: TechIconKey;
}

export function TechAppIcon({ icon, ...props }: TechAppIconProps) {
  const base = {
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': true as const,
    ...props,
  };

  switch (icon) {
    case 'python':
      return (
        <svg {...base}>
          <path
            d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h4v.6H6.5S3 6 3 10.6c0 4.6 3.1 4.4 3.1 4.4h1.8v-2.1s-.1-3 3-3h4.9s2.7.1 2.7-2.6V4.6S19 2 11.9 2Zm-1.8 1.5a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
            fill="currentColor"
          />
          <path
            d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9h-4v-.6h5.6s3.5.3 3.5-4.3c0-4.6-3.1-4.4-3.1-4.4h-1.8v2.1s.1 3-3 3H8.2s-2.7-.1-2.7 2.6v2.7S5 22 12.1 22Zm1.8-1.5a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
            fill="currentColor"
            opacity="0.72"
          />
        </svg>
      );

    case 'fastapi':
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12.8 5.5 7.4 13h4.2l-.8 5.5 5.8-7.5h-4.2l.4-5.5Z" fill="currentColor" />
        </svg>
      );

    case 'typescript':
      return (
        <svg {...base}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.2" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M6.3 11.3h5.2v1.4H9.7v5.8H8.1v-5.8H6.3v-1.4Zm9.6-.1c1.1 0 1.9.4 2.4 1l-1.1 1c-.4-.4-.8-.6-1.3-.6-.6 0-.9.2-.9.6 0 .4.4.6 1.3.9 1.4.4 2.2 1 2.2 2.2 0 1.4-1.1 2.3-2.7 2.3-1.2 0-2.3-.5-2.8-1.3l1.1-1c.4.5.9.8 1.6.8.7 0 1.1-.3 1.1-.7 0-.4-.3-.6-1.2-.9-1.4-.4-2.3-1-2.3-2.2 0-1.3 1.1-2 2.6-2Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg {...base}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.2" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M11 11.2v5c0 1.5-.8 2.3-2.2 2.3-.9 0-1.6-.4-2-1.1l1.2-.8c.2.4.5.5.8.5.5 0 .7-.2.7-.9v-5H11Zm5.2-.1c1.1 0 1.9.4 2.4 1.1l-1.2.9c-.3-.4-.7-.6-1.2-.6-.5 0-.8.2-.8.6 0 .4.4.5 1.3.9 1.3.4 2.2 1 2.2 2.2 0 1.4-1.1 2.3-2.7 2.3-1.3 0-2.3-.5-2.9-1.4l1.2-.9c.4.6.9.9 1.6.9.7 0 1-.3 1-.7s-.3-.6-1.2-.9c-1.4-.4-2.2-1-2.2-2.2 0-1.3 1-2.2 2.5-2.2Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'react':
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'nextjs':
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.5 16.5V7.6l8.8 11.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 7.5v5.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'vite':
      return (
        <svg {...base}>
          <path d="M20.5 4.8 12.4 20a.5.5 0 0 1-.9 0L3.5 4.8a.5.5 0 0 1 .5-.7l8 1.5 8-1.5a.5.5 0 0 1 .5.7Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="m14.8 3.2-4.6 1.2-.7 5.8 2.4-.6-.6 4.1 4.1-6.5-2.3.6 1.7-4.6Z" fill="currentColor" />
        </svg>
      );

    case 'kotlin':
      return (
        <svg {...base}>
          <path d="M3.5 3.5h17L12 12l8.5 8.5h-17v-17Z" fill="currentColor" />
        </svg>
      );

    case 'android':
      return (
        <svg {...base}>
          <path d="M6.2 10.5a5.8 5.8 0 0 1 11.6 0v.5H6.2v-.5Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8.6 5.6 7.1 3.4M15.4 5.6l1.5-2.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="9.8" cy="8.4" r="0.85" fill="currentColor" />
          <circle cx="14.2" cy="8.4" r="0.85" fill="currentColor" />
          <rect x="6.2" y="11" width="11.6" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.7" />
          <path d="M3.6 11.5v4.8M20.4 11.5v4.8M9.5 18v3M14.5 18v3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'flutter':
      return (
        <svg {...base}>
          <path d="M14.2 3 5.2 12l2.8 2.8L19.8 3h-5.6Z" fill="currentColor" />
          <path d="m14.2 11.4-4.7 4.7 4.7 4.9h5.6l-4.7-4.9 4.7-4.7h-5.6Z" fill="currentColor" opacity="0.72" />
        </svg>
      );

    case 'dart':
      return (
        <svg {...base}>
          <path d="M6.2 6.2 13.4 3l6.8 6.8v7.6l-3.6 3.6H8.8L4 16.2V8.6l2.2-2.4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M6.2 6.2 17 17" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'go':
      return (
        <svg {...base}>
          <path
            d="M3 9.5h4.2M2.2 12h4M4 14.5h3.5M11.8 8.8c-2 0-3.5 1.4-3.5 3.2s1.5 3.2 3.5 3.2c1.6 0 2.9-.9 3.2-2.3h-2.8M18.6 8.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'php':
      return (
        <svg {...base}>
          <ellipse cx="12" cy="12" rx="10" ry="6.2" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M6.2 14.3v-4.6h1.9c.9 0 1.4.5 1.4 1.3s-.5 1.3-1.4 1.3H6.2m4.5 2V8.5m0 2.1h1.2c.7 0 1.1.4 1.1 1.2v2.5m2.3 0v-4.6h1.9c.9 0 1.4.5 1.4 1.3s-.5 1.3-1.4 1.3h-1.9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'postgresql':
      return (
        <svg {...base}>
          <ellipse cx="12" cy="6" rx="7.2" ry="2.8" stroke="currentColor" strokeWidth="1.7" />
          <path d="M4.8 6v11.5c0 1.6 3.2 2.8 7.2 2.8s7.2-1.2 7.2-2.8V6" stroke="currentColor" strokeWidth="1.7" />
          <path d="M4.8 11.8c0 1.5 3.2 2.7 7.2 2.7s7.2-1.2 7.2-2.7" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'supabase':
      return (
        <svg {...base}>
          <path
            d="M13.3 20.6c-.5.7-1.6.3-1.6-.5v-6.9h7.1c1 0 1.5 1.1.9 1.9l-6.4 5.5ZM10.7 3.4c.5-.7 1.6-.3 1.6.5v6.9H5.2c-1 0-1.5-1.1-.9-1.9l6.4-5.5Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'docker':
      return (
        <svg {...base}>
          <path
            d="M3.2 13.5h15.2c1.6 0 2.8-.9 3.3-2.3-.7-.4-1.6-.4-2.2 0-.2-1-.9-1.7-1.7-2.1-.6.7-.7 1.6-.3 2.4H3.2c0 4 2.9 6.8 7.5 6.8 4.4 0 8-2.3 9.7-6.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M6.2 10.5h2.2v2H6.2v-2Zm3.1 0h2.2v2H9.3v-2Zm3.1 0h2.2v2h-2.2v-2Zm-3.1-2.8h2.2v2H9.3v-2Zm3.1 0h2.2v2h-2.2v-2Z" fill="currentColor" />
        </svg>
      );

    case 'playwright':
      return (
        <svg {...base}>
          <path
            d="M3.5 6.5c2.2-1.3 5.2-1.3 7.5 0v5.8c0 2.8-1.7 5.2-3.8 6-2.1-.8-3.7-3.2-3.7-6V6.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M13 5c2.3-1.3 5.3-1.3 7.5 0v6.2c0 2.8-1.6 5.2-3.7 6-.8-.3-1.6-.9-2.2-1.7"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M5.7 10.2h1.2M8.4 10.2h1.2M6 13.4c.7.6 1.8.6 2.5 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'vercel':
      return (
        <svg {...base}>
          <path d="M12 4 21.2 19.5H2.8L12 4Z" fill="currentColor" />
        </svg>
      );

    case 'tailscale':
      return (
        <svg {...base}>
          {[
            [6, 6], [12, 6], [18, 6],
            [6, 12], [12, 12], [18, 12],
            [6, 18], [12, 18], [18, 18],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="2.1"
              fill="currentColor"
              opacity={idx === 0 || idx === 2 || idx === 6 || idx === 8 ? 0.32 : 1}
            />
          ))}
        </svg>
      );

    case 'gemini':
      return (
        <svg {...base}>
          <path
            d="M12 2.5c.8 5.2 4.3 8.7 9.5 9.5-5.2.8-8.7 4.3-9.5 9.5-.8-5.2-4.3-8.7-9.5-9.5 5.2-.8 8.7-4.3 9.5-9.5Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'mlkit':
      return (
        <svg {...base}>
          <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M7.5 12h9M12 7.5v9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </svg>
      );

    case 'maplibre':
      return (
        <svg {...base}>
          <path d="m3.5 6.2 5.7-2.2 5.6 2.2 5.7-2.2v13.8l-5.7 2.2-5.6-2.2-5.7 2.2V6.2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M9.2 4v13.8M14.8 6.2V20" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="11.5" r="1.6" fill="currentColor" />
        </svg>
      );

    case 'htmlcss':
      return (
        <svg {...base}>
          <path d="m4.5 3.5 1.3 15L12 20.5l6.2-2 1.3-15H4.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8 8.5h8l-.4 4.2-3.6 1.2-3.6-1.2-.2-2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'git':
      return (
        <svg {...base}>
          <circle cx="7" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="7" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="17" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7 8.2v7.6M17 12.2c0 2.5-2.2 3.8-6 3.8H9.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
  }
}
