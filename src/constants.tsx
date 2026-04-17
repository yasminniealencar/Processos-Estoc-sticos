import React from 'react';

export const AVATARS = [
  {
    id: 'yasmin',
    name: 'Lead Engineer',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="grad-yasmin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#2dd4bf" />
          </linearGradient>
          <filter id="glow-yasmin">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <circle cx="20" cy="20" r="18" stroke="url(#grad-yasmin)" strokeWidth="1" strokeDasharray="4 2" />
        <path d="M20 8v4m0 16v4M8 20h4m16 0h4" stroke="#0ea5e9" strokeWidth="1" opacity="0.5" />
        <circle cx="20" cy="16" r="6" fill="url(#grad-yasmin)" filter="url(#glow-yasmin)" />
        <path d="M10 32c0-5.5 4.5-10 10-10s10 4.5 10 10" stroke="url(#grad-yasmin)" strokeWidth="2" strokeLinecap="round" filter="url(#glow-yasmin)" />
        <circle cx="20" cy="20" r="14" stroke="#0ea5e9" strokeWidth="0.5" opacity="0.2" />
      </svg>
    )
  },
  {
    id: 'architect',
    name: 'Systems Architect',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="grad-arch" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="32" height="32" rx="8" stroke="url(#grad-arch)" strokeWidth="1" strokeDasharray="2 2" />
        <path d="M20 10l6 10H14l6-10z" fill="url(#grad-arch)" opacity="0.8" />
        <path d="M12 30c0-4 3.5-7 8-7s8 3 8 7" stroke="url(#grad-arch)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="20" cy="20" r="15" stroke="url(#grad-arch)" strokeWidth="0.5" opacity="0.1" />
      </svg>
    )
  },
  {
    id: 'scientist',
    name: 'Data Scientist',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="grad-sci" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="18" stroke="url(#grad-sci)" strokeWidth="1" />
        <path d="M20 12a4 4 0 100 8 4 4 0 000-8z" fill="url(#grad-sci)" />
        <path d="M12 28c0-3 3-5 8-5s8 2 8 5" stroke="url(#grad-sci)" strokeWidth="2" strokeLinecap="round" />
        <path d="M10 10l20 20M30 10L10 30" stroke="url(#grad-sci)" strokeWidth="0.5" opacity="0.3" />
      </svg>
    )
  },
  {
    id: 'operator',
    name: 'Grid Operator',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="grad-op" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
        </defs>
        <path d="M20 4L4 32h32L20 4z" stroke="url(#grad-op)" strokeWidth="1" strokeDasharray="3 1" />
        <circle cx="20" cy="16" r="5" fill="url(#grad-op)" />
        <path d="M14 28c0-2 2.5-4 6-4s6 2 6 4" stroke="url(#grad-op)" strokeWidth="2" strokeLinecap="round" />
        <path d="M20 4v28" stroke="url(#grad-op)" strokeWidth="0.5" opacity="0.2" />
      </svg>
    )
  },
  {
    id: 'analyst',
    name: 'Env. Analyst',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="grad-ana" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#f472b6" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="18" stroke="url(#grad-ana)" strokeWidth="1" />
        <rect x="16" y="12" width="8" height="8" rx="2" fill="url(#grad-ana)" opacity="0.8" />
        <path d="M12 30c0-4 3.5-7 8-7s8 3 8 7" stroke="url(#grad-ana)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="20" cy="20" r="10" stroke="url(#grad-ana)" strokeWidth="0.5" opacity="0.2" />
      </svg>
    )
  },
  {
    id: 'specialist',
    name: 'Robotics Specialist',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="grad-rob" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
        </defs>
        <path d="M8 8h24v24H8V8z" stroke="url(#grad-rob)" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="20" cy="15" r="5" fill="url(#grad-rob)" />
        <path d="M12 28c0-3 3.5-5 8-5s8 2 8 5" stroke="url(#grad-rob)" strokeWidth="2" strokeLinecap="round" />
        <path d="M4 20h32" stroke="url(#grad-rob)" strokeWidth="0.5" opacity="0.2" />
      </svg>
    )
  },
  {
    id: 'security',
    name: 'Security Officer',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="grad-sec" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
        </defs>
        <path d="M20 4l14 6v10c0 8-6 14-14 16-8-2-14-8-14-16V10l14-6z" stroke="url(#grad-sec)" strokeWidth="1" strokeDasharray="2 2" />
        <circle cx="20" cy="16" r="5" fill="url(#grad-sec)" opacity="0.8" />
        <path d="M14 28c0-3 2.5-5 6-5s6 2 6 5" stroke="url(#grad-sec)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 'technician',
    name: 'Field Technician',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="grad-tech" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#fb923c" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="18" stroke="url(#grad-tech)" strokeWidth="1" strokeDasharray="5 5" />
        <path d="M20 12l4 8-4 8-4-8 4-8z" fill="url(#grad-tech)" opacity="0.8" />
        <path d="M12 30c0-4 3.5-7 8-7s8 3 8 7" stroke="url(#grad-tech)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }
];
