import { Tier } from '../types';
import { cn } from '../lib/utils';

interface TierBadgeProps {
  tier: Tier;
  className?: string;
}

export default function TierBadge({ tier, className }: TierBadgeProps) {
  const isHT = tier.startsWith('HT');
  const isLT = tier.startsWith('LT');
  const level = tier.substring(2);

  if (tier === '-') {
    return (
      <div className={cn(
        "w-10 h-5 md:w-9 md:h-5 rounded-[4px] bg-slate-900 border border-white/5 flex items-center justify-center grayscale opacity-30",
        className
      )}>
        <span className="text-[10px] font-bold text-gray-600">-</span>
      </div>
    );
  }

  return (
    <div className={cn(
      "w-10 h-5 md:w-9 md:h-5 rounded-[4px] flex items-center justify-center text-[10px] font-black transition-all shadow-sm",
      isHT ? `ht-${level}-block` : isLT ? "lt-block" : "bg-slate-800 text-gray-500",
      className
    )}>
      {tier}
    </div>
  );
}
