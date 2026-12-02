import React from 'react';
import { Compass, Check, MessageSquare, Sparkles, Loader2 } from 'lucide-react';

const POPULAR_DESTINATIONS = [
  'Goa',
  'Udaipur',
  'Dubai',
  'Jaipur',
  'Srinagar',
  'Mumbai',
  'Coorg',
  'Manali',
];

const INTEREST_OPTIONS = [
  { id: 'sightseeing', label: 'Sightseeing' },
  { id: 'culture', label: 'History & Heritage' },
  { id: 'food', label: 'Food & Cafes' },
  { id: 'adventure', label: 'Adventure Sports' },
  { id: 'beaches', label: 'Beaches & Water' },
  { id: 'wellness', label: 'Relaxation & Spa' },
];

export const TripPreferencesCard = ({
  destination,
  setDestination,
  departureCity,
  setDepartureCity,
  stayLocation,
  setStayLocation,
  days,
  setDays,
  travelersCount,
  setTravelersCount,
  budgetStyle,
  setBudgetStyle,
  transportMode,
  setTransportMode,
  pace,
  setPace,
  foodPreference,
  setFoodPreference,
  groupType,
  setGroupType,
  selectedInterests,
  toggleInterest,
  customPrompt,
  setCustomPrompt,
  generating,
  onGenerate,
}) => {
  return (
    <form onSubmit={onGenerate} className="glass-panel rounded-3xl border border-white/10 p-5 sm:p-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Column 1: Destination, Origin & Stay Area */}
        <div className="lg:col-span-4 space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              Destination City / Route *
            </label>
            <input
              type="text"
              required
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g. Goa, Wayanad → Coorg → Kabini..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-ink-950 border border-white/10 text-white text-xs sm:text-sm focus:outline-none focus:border-coral-500 transition-colors"
            />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {POPULAR_DESTINATIONS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDestination(d)}
                  className={`px-2 py-0.5 rounded-lg text-[11px] font-semibold transition-colors ${
                    destination.toLowerCase() === d.toLowerCase()
                      ? 'bg-coral-500/20 text-coral-400 border border-coral-500/40'
                      : 'bg-ink-900 text-slate-400 hover:text-white border border-white/5'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Departing From
              </label>
              <input
                type="text"
                value={departureCity}
                onChange={(e) => setDepartureCity(e.target.value)}
                placeholder="e.g. Bangalore"
                className="w-full px-3 py-2 rounded-xl bg-ink-950 border border-white/10 text-white text-xs focus:outline-none focus:border-coral-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Hotel / Stay Area
              </label>
              <input
                type="text"
                value={stayLocation}
                onChange={(e) => setStayLocation(e.target.value)}
                placeholder="e.g. Madikeri"
                className="w-full px-3 py-2 rounded-xl bg-ink-950 border border-white/10 text-white text-xs focus:outline-none focus:border-coral-500"
              />
            </div>
          </div>
        </div>

        {/* Column 2: Duration (1-30), Group, Transport, Pace, Budget */}
        <div className="lg:col-span-4 space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-[11px] font-bold text-slate-300">
                Duration (1–30 Days)
              </label>
              <span className="text-[11px] font-mono font-bold text-coral-400">
                {days} {Number(days) === 1 ? 'Day' : 'Days'}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex flex-wrap gap-1 flex-1">
                {[2, 3, 5, 7, 10, 14].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDays(d)}
                    className={`px-2 py-1 rounded-lg text-[11px] font-bold border transition-all ${
                      Number(days) === d
                        ? 'bg-coral-500/20 border-coral-500 text-coral-400'
                        : 'bg-ink-950 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    {d}D
                  </button>
                ))}
              </div>
              <input
                type="number"
                min="1"
                max="30"
                value={days}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === '') {
                    setDays('');
                    return;
                  }
                  const num = Math.min(30, Math.max(1, Number(val) || 1));
                  setDays(num);
                }}
                onBlur={() => {
                  if (!days || Number(days) < 1) setDays(1);
                }}
                aria-label="Custom number of days"
                className="w-16 px-2 py-1 rounded-lg bg-ink-950 border border-white/10 text-white text-xs font-mono font-bold text-center focus:outline-none focus:border-coral-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Travelers
              </label>
              <select
                value={travelersCount}
                onChange={(e) => setTravelersCount(Number(e.target.value))}
                className="w-full px-2.5 py-2 rounded-xl bg-ink-950 border border-white/10 text-white text-xs focus:outline-none focus:border-coral-500"
              >
                <option value="1">1 Traveler</option>
                <option value="2">2 Travelers</option>
                <option value="4">4 Travelers</option>
                <option value="6">6+ Travelers</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Group Type
              </label>
              <select
                value={groupType}
                onChange={(e) => setGroupType(e.target.value)}
                className="w-full px-2.5 py-2 rounded-xl bg-ink-950 border border-white/10 text-white text-xs focus:outline-none focus:border-coral-500"
              >
                <option value="solo">Solo</option>
                <option value="couple">Couple</option>
                <option value="family_kids">Family w/ Kids</option>
                <option value="friends">Friends Group</option>
                <option value="elderly">Elderly-Friendly</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Transport
              </label>
              <select
                value={transportMode}
                onChange={(e) => setTransportMode(e.target.value)}
                className="w-full px-2.5 py-2 rounded-xl bg-ink-950 border border-white/10 text-white text-xs focus:outline-none focus:border-coral-500"
              >
                <option value="car">Own Car / Road Trip</option>
                <option value="cab">Cab / Private Taxi</option>
                <option value="train_local">Train + Local</option>
                <option value="flight_cab">Flight + Cab</option>
                <option value="bike">Bike / Scooter</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Pace
              </label>
              <select
                value={pace}
                onChange={(e) => setPace(e.target.value)}
                className="w-full px-2.5 py-2 rounded-xl bg-ink-950 border border-white/10 text-white text-xs focus:outline-none focus:border-coral-500"
              >
                <option value="relaxed">Relaxed (2–3 places / day)</option>
                <option value="balanced">Balanced (3–4 places / day)</option>
                <option value="packed">Action-Packed (5+ places / day)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-300 mb-1">
              Budget Style
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'budget', label: 'Budget' },
                { id: 'moderate', label: 'Balanced' },
                { id: 'luxury', label: 'Luxury' },
              ].map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBudgetStyle(b.id)}
                  className={`py-1.5 text-xs font-bold rounded-xl border transition-all text-center ${
                    budgetStyle === b.id
                      ? 'bg-coral-500/20 border-coral-500 text-coral-400'
                      : 'bg-ink-950 border-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Column 3: Food, Interests, Custom Prompt & Generate */}
        <div className="lg:col-span-4 space-y-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-300 mb-1">
              Food Preference
            </label>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'any', label: 'Any / Local' },
                { id: 'veg', label: 'Pure Veg' },
                { id: 'jain', label: 'Jain' },
                { id: 'nonveg', label: 'Non-Veg' },
                { id: 'halal', label: 'Halal' },
              ].map((fp) => (
                <button
                  key={fp.id}
                  type="button"
                  onClick={() => setFoodPreference(fp.id)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-semibold border transition-all ${
                    foodPreference === fp.id
                      ? 'bg-teal-500/15 border-teal-500/45 text-teal-300'
                      : 'bg-ink-950 border-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {fp.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-300 mb-1">
              Interests
            </label>
            <div className="flex flex-wrap gap-1.5">
              {INTEREST_OPTIONS.map((item) => {
                const isSelected = selectedInterests.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleInterest(item.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border flex items-center gap-1 transition-all ${
                      isSelected
                        ? 'bg-teal-500/15 border-teal-500/40 text-teal-300'
                        : 'bg-ink-950 border-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isSelected && <Check className="w-3 h-3 text-teal-400" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 flex items-center gap-1.5 mb-1">
              <MessageSquare className="w-3 h-3 text-amber-400" />
              <span>Special Instructions (Optional)</span>
            </label>
            <textarea
              rows={2}
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="e.g. Include hidden gems, avoid steep treks, sunrise viewpoints..."
              className="w-full px-3 py-2 rounded-xl bg-ink-950 border border-white/10 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-coral-500 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={generating}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-coral-500 to-amber-500 hover:from-coral-600 hover:to-amber-600 text-white text-xs font-bold shadow-glow flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            {generating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating Itinerary...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Personalized Itinerary</span>
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
};
