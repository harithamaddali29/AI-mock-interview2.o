import React from 'react';
import { AchievementBadge } from '../types';

interface BadgeListProps {
  badges: AchievementBadge[];
}

export const BadgeList: React.FC<BadgeListProps> = ({ badges }) => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {badges.map((b) => (
        <div
          key={b.id}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-100/90 hover:bg-stone-200/80 rounded-full border border-stone-200/80 text-xs font-medium text-stone-700 transition-colors shadow-2xs"
          title={b.description}
        >
          <span className="text-sm">{b.icon}</span>
          <span>{b.title}</span>
        </div>
      ))}
    </div>
  );
};
