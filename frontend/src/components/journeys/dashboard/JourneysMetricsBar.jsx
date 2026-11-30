import React from 'react';
import { Map, Calendar, Compass, Wallet } from 'lucide-react';
import { formatCurrency } from '../../../utils/formatters';

export const JourneysMetricsBar = ({ metrics = {}, activeStatus = 'all', onSelectStatus }) => {
  const cards = [
    {
      id: 'all',
      label: 'Total Journeys',
      value: metrics.totalTrips || 0,
      icon: Map,
      iconBg: 'bg-coral-500/15 text-coral-400 border-coral-500/25',
      valueClass: 'text-white',
      clickable: true,
    },
    {
      id: 'upcoming',
      label: 'Upcoming',
      value: metrics.upcomingCount || 0,
      icon: Calendar,
      iconBg: 'bg-teal-500/15 text-teal-400 border-teal-500/25',
      valueClass: 'text-white',
      clickable: true,
    },
    {
      id: 'ongoing',
      label: 'In Progress',
      value: metrics.ongoingCount || 0,
      icon: Compass,
      iconBg: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
      valueClass: 'text-amber-400',
      clickable: true,
    },
    {
      id: 'budget',
      label: 'Planned Budget',
      value: formatCurrency(metrics.totalPlannedBudget || 0),
      icon: Wallet,
      iconBg: 'bg-purple-500/15 text-purple-400 border-purple-500/25',
      valueClass: 'text-white',
      clickable: false,
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        const isActive = card.clickable && activeStatus === card.id;
        return (
          <button
            key={card.id}
            type="button"
            disabled={!card.clickable}
            onClick={() => card.clickable && onSelectStatus?.(card.id)}
            className={`text-left glass-card rounded-2xl p-4 sm:p-5 border transition-all ${
              card.clickable ? 'cursor-pointer hover:-translate-y-0.5 hover:border-white/25' : 'cursor-default'
            } ${isActive ? 'border-coral-500/50 bg-coral-500/[0.04]' : 'border-white/10'}`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {card.label}
              </span>
              <span className={`w-7 h-7 rounded-xl border flex items-center justify-center shrink-0 ${card.iconBg}`}>
                <Icon className="w-3.5 h-3.5" />
              </span>
            </div>
            <p className={`text-xl sm:text-2xl font-black font-display truncate ${card.valueClass}`}>
              {card.value}
            </p>
          </button>
        );
      })}
    </div>
  );
};
