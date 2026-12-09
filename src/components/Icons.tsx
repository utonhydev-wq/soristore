import React from 'react';

interface IconProps {
  className?: string;
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.48 0 .12 5.36.12 11.94c0 2.1.55 4.16 1.6 5.98L0 24l6.25-1.64a11.9 11.9 0 0 0 5.8 1.48h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.19-3.48-8.42ZM12.06 21.82h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.87 9.87 0 0 1-1.52-5.27c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.45 9.88-9.91 9.88Zm5.43-7.42c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.57-.34Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.5" cy="6.5" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function GoogleGIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.29v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.29 14.29A7.2 7.2 0 0 1 4.91 12c0-.8.14-1.57.38-2.29v-3.1H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.39l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l4 3.1C6.23 6.88 8.88 4.77 12 4.77Z"
      />
    </svg>
  );
}

export function MapPinIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 21.25s-6.75-5.6-6.75-11.25a6.75 6.75 0 1 1 13.5 0c0 5.65-6.75 11.25-6.75 11.25Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function ClockIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9.25" />
      <path d="M12 7v5.25l3.25 1.75" />
    </svg>
  );
}

export function StarIcon({ className = 'w-3.5 h-3.5' }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M10 1.75l2.53 5.13 5.66.82-4.1 3.99.97 5.64L10 14.66l-5.06 2.67.97-5.64-4.1-3.99 5.66-.82L10 1.75Z" />
    </svg>
  );
}

export function ChevronDownIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function SolarChatIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M20 11.5a7.5 7.5 0 0 1-11.2 6.53L4 19.25l1.22-4.38A7.5 7.5 0 1 1 20 11.5Z" />
      <path d="M9.2 13.1a3.1 3.1 0 0 1 6.2 0" />
      <path d="M12.3 7.7v1.1" />
      <path d="M8.8 9.2l.75.75" />
      <path d="M15.8 9.2l-.75.75" />
    </svg>
  );
}

export function CloseIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function SendIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 3 10 14" />
      <path d="m21 3-7 18-4-7-7-4 18-7Z" />
    </svg>
  );
}

export function CopyIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="9" y="9" width="11" height="11" rx="2.2" />
      <path d="M5 15H4.5A2.5 2.5 0 0 1 2 12.5v-8A2.5 2.5 0 0 1 4.5 2h8A2.5 2.5 0 0 1 15 4.5V5" />
    </svg>
  );
}

export function CheckIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export function SunIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2" />
      <path d="M12 19.5v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2.5 12h2" />
      <path d="M19.5 12h2" />
      <path d="m4.93 19.07 1.41-1.41" />
      <path d="m17.66 6.34 1.41-1.41" />
    </svg>
  );
}

export function MoonIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.2 14.3A8.2 8.2 0 0 1 9.7 3.8a8.4 8.4 0 1 0 10.5 10.5Z" />
    </svg>
  );
}

/**
 * Authorial 1px ultrathin solar line-art backdrop for the top hero.
 * Strictly rendered inside overflow-hidden pointer-events-none containers.
 */
export function SolarArchBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[440px] overflow-hidden select-none"
    >
      <div
        className="absolute left-1/2 top-[-120px] h-[380px] w-[560px] -translate-x-1/2 rounded-full opacity-55 dark:opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(245, 183, 59, 0.16) 0%, rgba(224, 74, 0, 0.05) 48%, rgba(250, 248, 245, 0) 74%)',
        }}
      />
      <svg
        viewBox="0 0 640 340"
        fill="none"
        className="absolute left-1/2 top-0 w-[640px] -translate-x-1/2 opacity-80 dark:opacity-95"
        preserveAspectRatio="xMidYMin meet"
      >
        {/* Outer fine solar arch */}
        <path
          d="M70 300 A250 250 0 0 1 570 300"
          stroke="#E04A00"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
        {/* Mid solar arch */}
        <path
          d="M140 300 A180 180 0 0 1 500 300"
          stroke="#F5B73B"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="3 6"
        />
        {/* Inner horizon arch */}
        <path
          d="M210 300 A110 110 0 0 1 430 300"
          stroke="#E04A00"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
        {/* Delicate radial rays above the emblem */}
        <g stroke="#F5B73B" strokeOpacity="0.28" strokeWidth="1" strokeLinecap="round">
          <line x1="320" y1="18" x2="320" y2="52" />
          <line x1="256" y1="30" x2="266" y2="62" />
          <line x1="384" y1="30" x2="374" y2="62" />
          <line x1="198" y1="62" x2="218" y2="88" />
          <line x1="442" y1="62" x2="422" y2="88" />
          <line x1="152" y1="110" x2="178" y2="128" />
          <line x1="488" y1="110" x2="462" y2="128" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Minimal 1px editorial horizon divider with subtle rising sun geometry.
 */
export function SolarDivider({ className = 'my-7' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 overflow-hidden pointer-events-none ${className}`}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E8DDD1] to-[#E8DDD1] dark:via-[#332B25] dark:to-[#332B25]" />
      <svg viewBox="0 0 44 16" fill="none" className="h-4 w-11 shrink-0">
        <line
          x1="2"
          y1="13"
          x2="42"
          y2="13"
          className="stroke-[#D9C8B6] dark:stroke-[#473B33]"
          strokeWidth="1"
        />
        <path
          d="M15 13a7 7 0 0 1 14 0"
          stroke="#E04A00"
          strokeOpacity="0.52"
          strokeWidth="1"
        />
        <line
          x1="22"
          y1="2"
          x2="22"
          y2="4.2"
          stroke="#F5B73B"
          strokeOpacity="0.65"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <line
          x1="14.5"
          y1="5.2"
          x2="16"
          y2="6.7"
          stroke="#F5B73B"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <line
          x1="29.5"
          y1="5.2"
          x2="28"
          y2="6.7"
          stroke="#F5B73B"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#E8DDD1] to-[#E8DDD1] dark:via-[#332B25] dark:to-[#332B25]" />
    </div>
  );
}
