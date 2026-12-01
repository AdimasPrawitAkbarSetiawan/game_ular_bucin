import React from 'react';

export const CoupleIllustration: React.FC<{ className?: string }> = ({
  className = 'w-60 h-44',
}) => {
  return (
    <svg
      viewBox="0 0 280 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Ilustrasi Pasangan Romantis"
    >
      {/* Soft pastel glow backdrop */}
      <ellipse cx="140" cy="166" rx="108" ry="15" fill="#FECDD3" fillOpacity="0.55" />
      <circle cx="140" cy="94" r="76" fill="url(#bgGlow)" />

      {/* Sparkles & floating hearts */}
      <path
        d="M140 42 C140 36 132 32 128 37 C124 42 132 49 140 55 C148 49 156 42 152 37 C148 32 140 36 140 42Z"
        fill="#FB7185"
        className="animate-bounce-soft"
      />
      <path
        d="M66 56 C66 53 61.5 51 59.5 53.5 C57.5 56 61.5 60 66 63.5 C70.5 60 74.5 56 72.5 53.5 C70.5 51 66 53 66 56Z"
        fill="#F472B6"
        opacity="0.8"
      />
      <path
        d="M214 52 C214 49 209.5 47 207.5 49.5 C205.5 52 209.5 56 214 59.5 C218.5 56 222.5 52 220.5 49.5 C218.5 47 214 49 214 52Z"
        fill="#FB923C"
        opacity="0.8"
      />
      <circle cx="88" cy="36" r="3" fill="#FBBF24" />
      <circle cx="195" cy="34" r="3.5" fill="#F472B6" />
      <circle cx="228" cy="86" r="2.5" fill="#A78BFA" />
      <circle cx="52" cy="92" r="2.5" fill="#38BDF8" />

      {/* Left Character (Partner 1) */}
      <g>
        {/* Body / Sweater */}
        <path
          d="M78 164 C78 134 90 122 108 122 C125 122 135 135 135 164 Z"
          fill="#60A5FA"
        />
        {/* Collar */}
        <path d="M98 122 Q108 130 118 122" stroke="#EFF6FF" strokeWidth="3.5" strokeLinecap="round" />
        {/* Hair back */}
        <circle cx="107" cy="88" r="28" fill="#3B2F2F" />
        {/* Face */}
        <circle cx="108" cy="94" r="24" fill="#FDE1D3" />
        {/* Hair bangs */}
        <path
          d="M84 89 C84 71 97 64 111 65 C124 66 132 76 131 90 C124 81 114 78 101 81 C93 83 88 86 84 89Z"
          fill="#3B2F2F"
        />
        {/* Blush */}
        <ellipse cx="95" cy="100" rx="4.5" ry="2.6" fill="#FDA4AF" opacity="0.7" />
        <ellipse cx="120" cy="100" rx="4.5" ry="2.6" fill="#FDA4AF" opacity="0.7" />
        {/* Happy Eyes */}
        <path d="M97 93 Q100 89 103 93" stroke="#3B2F2F" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M112 93 Q115 89 118 93" stroke="#3B2F2F" strokeWidth="2.4" strokeLinecap="round" />
        {/* Smile */}
        <path d="M103 102 Q108 107 113 102" stroke="#B91C1C" strokeWidth="2.2" strokeLinecap="round" />
        {/* Arm holding hand */}
        <path
          d="M126 136 Q137 146 141 144"
          stroke="#60A5FA"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </g>

      {/* Right Character (Partner 2) */}
      <g>
        {/* Long Hair Back */}
        <path
          d="M148 92 C146 70 158 60 174 61 C192 62 203 78 202 106 C201 124 196 134 190 138 L153 136 C148 126 147 109 148 92Z"
          fill="#4A2C2A"
        />
        {/* Body / Dress */}
        <path
          d="M145 164 C146 135 157 122 173 122 C191 122 203 134 203 164 Z"
          fill="#FB7185"
        />
        {/* Ribbon detail */}
        <circle cx="173" cy="134" r="3.5" fill="#FFF1F2" />
        {/* Face */}
        <circle cx="173" cy="95" r="23.5" fill="#FFE4D6" />
        {/* Hair bangs */}
        <path
          d="M150 91 C152 74 164 66 177 67 C190 68 197 78 196 92 C188 83 177 80 164 83 C158 85 153 88 150 91Z"
          fill="#4A2C2A"
        />
        {/* Cute hairclip */}
        <rect x="184" y="76" width="9" height="4" rx="2" transform="rotate(22 184 76)" fill="#FBBF24" />
        {/* Blush */}
        <ellipse cx="160" cy="101" rx="4.5" ry="2.6" fill="#FB7185" opacity="0.65" />
        <ellipse cx="185" cy="101" rx="4.5" ry="2.6" fill="#FB7185" opacity="0.65" />
        {/* Happy Eyes */}
        <path d="M162 94 Q165 90 168 94" stroke="#4A2C2A" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M177 94 Q180 90 183 94" stroke="#4A2C2A" strokeWidth="2.4" strokeLinecap="round" />
        {/* Smile */}
        <path d="M168 103 Q173 108 178 103" stroke="#BE123C" strokeWidth="2.2" strokeLinecap="round" />
        {/* Arm holding hand */}
        <path
          d="M154 136 Q143 146 139 144"
          stroke="#FB7185"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </g>

      {/* Joined hands + mini heart */}
      <circle cx="140" cy="144" r="5.5" fill="#FDE1D3" />
      <path
        d="M140 132 C140 129.5 136.5 128 135 130 C133.5 132 136.5 135.5 140 138 C143.5 135.5 146.5 132 145 130 C143.5 128 140 129.5 140 132Z"
        fill="#E11D48"
      />

      {/* Mini cute dice on the bottom left */}
      <g transform="translate(36 132) rotate(-14)">
        <rect x="0" y="0" width="26" height="26" rx="7" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="2.2" />
        <circle cx="8" cy="8" r="2.3" fill="#E11D48" />
        <circle cx="18" cy="18" r="2.3" fill="#E11D48" />
        <circle cx="13" cy="13" r="2.3" fill="#E11D48" />
      </g>

      {/* Mini cute ladder badge on the bottom right */}
      <g transform="translate(220 128) rotate(12)">
        <rect x="0" y="0" width="28" height="28" rx="8" fill="#FEF3C7" stroke="#FBBF24" strokeWidth="2" />
        <line x1="9" y1="6" x2="9" y2="22" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="19" y1="6" x2="19" y2="22" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="9" y1="10" x2="19" y2="10" stroke="#D97706" strokeWidth="2.2" />
        <line x1="9" y1="14.5" x2="19" y2="14.5" stroke="#D97706" strokeWidth="2.2" />
        <line x1="9" y1="19" x2="19" y2="19" stroke="#D97706" strokeWidth="2.2" />
      </g>

      <defs>
        <radialGradient id="bgGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(140 94) rotate(90) scale(76)">
          <stop stopColor="#FFE4E6" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FFF1F2" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
};
