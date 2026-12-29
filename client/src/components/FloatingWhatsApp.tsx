'use client';

export default function FloatingWhatsApp({
  enabled,
  phone,
  message,
}: {
  enabled?: boolean;
  phone?: string;
  message?: string;
}) {
  if (!enabled) return null;
  const rawDigits = String(phone || '').replace(/\D+/g, '');
  if (!rawDigits) return null;
  const digits = rawDigits.length === 10 ? `91${rawDigits}` : rawDigits;

  const text = String(message || 'Hi! I would like to discuss a project with Addymize.').trim();
  const href = `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

  return (
    <>
      <style>{`
        @keyframes wa-handset-ring {
          0%, 58%, 100% { transform: rotate(0deg); }
          64% { transform: rotate(-14deg); }
          70% { transform: rotate(12deg); }
          76% { transform: rotate(-10deg); }
          82% { transform: rotate(8deg); }
          88% { transform: rotate(-4deg); }
          94% { transform: rotate(2deg); }
        }
        .wa-handset-anim {
          transform-box: fill-box;
          transform-origin: center;
          animation: wa-handset-ring 2.8s ease-in-out infinite;
        }
        .group:hover .wa-handset-anim {
          animation-duration: 1.1s;
        }
      `}</style>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[60] inline-flex items-center justify-center hover:scale-110 active:scale-95 transition-[scale,transform] duration-200"
      >
        {/* Desktop tooltip */}
        <span className="hidden md:inline-flex items-center gap-1.5 absolute right-[4.1rem] whitespace-nowrap px-3.5 py-1.5 rounded-full bg-slate-900/95 backdrop-blur-md text-white text-xs font-semibold shadow-xl opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-[opacity,translate,transform] duration-200">
          <svg
            className="w-4 h-4 text-[#34B7F1] shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M2 12.5l4.2 4.2L14 9" />
            <path d="M8 12.5l4.2 4.2L22 7" />
          </svg>
          Chat on WhatsApp
        </span>

        {/* Premium 3D glossy WhatsApp bubble with animated ringing phone inside */}
        <svg
          className="w-13 h-13 sm:w-14 sm:h-14 drop-shadow-[0_10px_22px_rgba(18,140,126,0.6)] group-hover:drop-shadow-[0_14px_26px_rgba(37,211,102,0.7)] transition-[filter] duration-200"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="waBubbleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#42EE84" />
              <stop offset="52%" stopColor="#25D366" />
              <stop offset="100%" stopColor="#128C7E" />
            </linearGradient>
            <linearGradient id="waGloss" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Main gradient speech bubble with crisp white rim */}
          <path
            fill="url(#waBubbleGrad)"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
            d="M24 3.5C12.68 3.5 3.5 12.68 3.5 24c0 3.84 1.06 7.43 2.9 10.5L3.5 44.5l10.28-2.7A20.4 20.4 0 0024 44.5c11.32 0 20.5-9.18 20.5-20.5S35.32 3.5 24 3.5z"
          />

          {/* Subtle top glossy sheen */}
          <ellipse cx="24" cy="13.5" rx="13" ry="6.5" fill="url(#waGloss)" />

          {/* Static inner white ring outline */}
          <path
            fill="#FFFFFF"
            d="M24 8.2C15.27 8.2 8.2 15.27 8.2 24c0 3.17.93 6.12 2.54 8.6l-1.66 6.08 6.24-1.63A15.7 15.7 0 0024 39.8c8.73 0 15.8-7.07 15.8-15.8S32.73 8.2 24 8.2zm0 28.9c-2.72 0-5.27-.8-7.4-2.18l-.53-.34-5.5 1.44 1.47-5.36-.37-.55A13.06 13.06 0 0110.9 24c0-7.23 5.87-13.1 13.1-13.1 7.23 0 13.1 5.87 13.1 13.1 0 7.23-5.87 13.1-13.1 13.1z"
          />

          {/* Animated ringing phone handset inside */}
          <path
            className="wa-handset-anim"
            fill="#FFFFFF"
            d="M31.2 27.28c-.39-.2-2.34-1.15-2.7-1.28-.36-.13-.62-.2-.89.2-.26.39-1.02 1.28-1.25 1.55-.23.26-.46.3-.85.1-.39-.2-1.66-.61-3.17-1.96-1.18-1.05-1.97-2.34-2.2-2.73-.23-.39-.02-.61.17-.8.18-.18.39-.46.59-.69.2-.23.26-.39.39-.66.13-.26.07-.49-.03-.69-.1-.2-.89-2.14-1.22-2.93-.32-.78-.65-.67-.89-.68-.23-.01-.49-.01-.75-.01s-.69.1-1.05.49c-.36.39-1.38 1.35-1.38 3.3s1.41 3.82 1.61 4.08c.2.26 2.78 4.25 6.74 5.96.94.41 1.68.65 2.25.83.95.3 1.81.26 2.49.16.76-.11 2.34-.96 2.66-1.88.33-.92.33-1.71.23-1.88-.1-.16-.36-.26-.75-.46z"
          />
        </svg>
      </a>
    </>
  );
}
