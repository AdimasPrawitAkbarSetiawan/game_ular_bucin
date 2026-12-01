import React from 'react';
import { getPawnById } from '../data/themes';

interface PawnAvatarProps {
  pawnId: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  active?: boolean;
  labelBadge?: string;
  className?: string;
}

const SIZE_CLASSES = {
  xs: 'w-6 h-6 text-xs border-2',
  sm: 'w-8 h-8 text-base border-2',
  md: 'w-11 h-11 text-xl border-[3px]',
  lg: 'w-14 h-14 text-2xl border-[3px]',
};

export const PawnAvatar: React.FC<PawnAvatarProps> = ({
  pawnId,
  size = 'md',
  active = false,
  labelBadge,
  className = '',
}) => {
  const pawn = getPawnById(pawnId);

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full shadow-md select-none transition-transform duration-200 ${SIZE_CLASSES[size]} ${className}`}
      style={{
        backgroundColor: pawn.bgLight,
        borderColor: pawn.color,
        boxShadow: active
          ? `0 0 0 4px ${pawn.ring}, 0 6px 14px -3px rgba(0,0,0,0.22)`
          : '0 4px 10px -2px rgba(0,0,0,0.18)',
      }}
      title={pawn.label}
    >
      <span className="leading-none drop-shadow-sm">{pawn.emoji}</span>
      {labelBadge && (
        <span
          className="absolute -bottom-1.5 -right-1.5 px-1 py-0.2 rounded-full text-[9px] font-bold text-white leading-tight shadow"
          style={{ backgroundColor: pawn.color }}
        >
          {labelBadge}
        </span>
      )}
    </div>
  );
};
