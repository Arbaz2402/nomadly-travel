import React, { useState } from 'react';
import {
  MessageSquare,
  Layers,
  Map,
  ExternalLink,
  ArrowRight,
  Loader2,
  Route,
  MapPin,
  BedDouble,
  Sparkles,
} from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import {
  cleanVenueTitle,
  buildExactVenueQuery,
  getGoogleMapsRouteUrl,
  getAllTripStopsRouteUrl,
} from '../../utils/mapsUrlBuilder';

export const GeneratedItineraryView = ({
  itinerary,
  activeDayIndex,
  setActiveDayIndex,
  exporting,
  generating,
  onRefine,
  onExportToJourney,
}) => {
  const [refineInput, setRefineInput] = useState('');

  const submitRefine = (e) => {
    e.preventDefault();
    if (!refineInput.trim() || !onRefine) return;
    onRefine(refineInput.trim());
    setRefineInput('');
  };

  return (
    <div className="space-y-6">
      {/* Generated Header Summary */}
      <div className="glass-panel rounded-3xl border border-white/10 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] uppercase font-bold text-teal-400 tracking-wider">
                AI Recommended Plan • {itinerary.days?.length} Days
              </span>
              {itinerary.source && (
                <span className="px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/20 text-[10px] font-semibold">
                  {itinerary.source.includes('gemini') ? 'Google Gemini AI' : 'Nomadly Engine'}
                </span>
              )}
            </div>
            <h2 className="text-2xl font-extrabold text-white font-display">
              {itinerary.title}
            </h2>
            {itinerary.customPrompt && (
              <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs">
                <MessageSquare className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Custom Prompt: &ldquo;{itinerary.customPrompt}&rdquo;</span>
              </div>
            )}
          </div>

          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
              Estimated Budget
            </span>
            <span className="text-2xl font-extrabold text-white font-display">
              {formatCurrency(itinerary.estimatedTotalBudget, itinerary.currency)}
            </span>
          </div>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">{itinerary.overview}</p>

        {/* 1-Click Export & Multi-Stop Route Banner */}
        <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/5">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Layers className="w-4 h-4 text-coral-400" />
            <span>Ready to organize or navigate this itinerary?</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Entire Trip Multi-Stop Route Button */}
            {getAllTripStopsRouteUrl(itinerary.days, itinerary.destination, {
              departureCity: itinerary.departureCity,
            }) && (
              <a
                href={getAllTripStopsRouteUrl(itinerary.days, itinerary.destination, {
                  departureCity: itinerary.departureCity,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-ink-900 hover:bg-ink-850 border border-white/10 hover:border-coral-500/40 text-white text-xs font-bold flex items-center gap-2 transition-all shadow-sm group"
                title="Open all stops across the entire trip chained together in Google Maps"
              >
                <Map className="w-3.5 h-3.5 text-coral-400 group-hover:scale-110 transition-transform" />
                <span>Complete Trip Route (All Stops)</span>
                <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-white" />
              </a>
            )}

            <button
              onClick={onExportToJourney}
              disabled={exporting}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white text-xs font-bold shadow-glow-teal flex items-center gap-2 transition-all disabled:opacity-50"
            >
              {exporting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Exporting...</span>
                </>
              ) : (
                <>
                  <span>Save & Export to My Journeys</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Interactive Refinement Bar (no need for external ChatGPT) */}
        {onRefine && (
          <div className="pt-3 border-t border-white/5 space-y-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-400 mr-1 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-coral-400" />
                Tweak Plan:
              </span>
              {[
                'Make less hectic',
                'More local food spots',
                'Add hidden gems',
                'Reduce driving time',
              ].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  disabled={generating}
                  onClick={() => onRefine(preset)}
                  className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-coral-500/15 border border-white/10 hover:border-coral-500/40 text-[11px] font-semibold text-slate-300 hover:text-white transition-all disabled:opacity-50"
                >
                  {preset}
                </button>
              ))}
            </div>
            <form onSubmit={submitRefine} className="flex items-center gap-2">
              <input
                type="text"
                value={refineInput}
                onChange={(e) => setRefineInput(e.target.value)}
                placeholder="Ask for any change (e.g. Swap Day 2 waterfall for a coffee estate tour)..."
                className="flex-1 px-3.5 py-2 rounded-xl bg-ink-950 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-coral-500"
              />
              <button
                type="submit"
                disabled={generating || !refineInput.trim()}
                className="px-4 py-2 rounded-xl bg-ink-800 hover:bg-coral-500 border border-white/10 text-xs font-bold text-white transition-all disabled:opacity-40"
              >
                Refine
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Day-by-Day Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {itinerary.days?.map((d, index) => (
          <button
            key={index}
            onClick={() => setActiveDayIndex(index)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeDayIndex === index
                ? 'bg-coral-500 text-white shadow-glow'
                : 'bg-ink-900 border border-white/5 text-slate-400 hover:text-white'
            }`}
          >
            Day {d.day}: {d.title?.split(':')[0]}
          </button>
        ))}
      </div>

      {/* Active Day Activities List */}
      {itinerary.days?.[activeDayIndex] && (() => {
        const activeDay = itinerary.days[activeDayIndex];
        const prevDay = activeDayIndex > 0 ? itinerary.days[activeDayIndex - 1] : null;
        const totalDays = itinerary.days.length;
        const isFirstDay = activeDayIndex === 0;
        const isLastDay = activeDayIndex === totalDays - 1;
        const rawStay = (itinerary.stayLocation || itinerary.recommendedStayArea || '').split('—')[0].split('(')[0].trim();
        const stayAnchor = rawStay
          ? (rawStay.toLowerCase().includes((itinerary.destination || '').toLowerCase()) ? rawStay : `${rawStay}, ${itinerary.destination}`)
          : '';
        const originAnchor = itinerary.departureCity || '';
        const prevStayAnchor = prevDay?.overnightStay?.googleMapsQuery || prevDay?.overnightStay?.name || '';
        const todayStayAnchor = activeDay.overnightStay?.googleMapsQuery || activeDay.overnightStay?.name || '';
        const routeStart = isFirstDay && originAnchor ? originAnchor : (prevStayAnchor || stayAnchor);
        const routeEnd = isLastDay && originAnchor ? originAnchor : (todayStayAnchor || stayAnchor);
        const routeStartLabel = isFirstDay && originAnchor
          ? `Start: ${originAnchor}`
          : `Hotel: ${prevDay?.overnightStay?.name || rawStay}`;
        const routeEndLabel = isLastDay && originAnchor
          ? `Return: ${originAnchor}`
          : activeDay.overnightStay?.name
          ? `Stay: ${activeDay.overnightStay.name}`
          : 'Return to Hotel';
        const dayRouteUrl = getGoogleMapsRouteUrl(activeDay.activities, itinerary.destination, {
          startPoint: routeStart,
          endPoint: routeEnd,
        });

        return (
        <div className="glass-panel rounded-3xl border border-white/10 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400 block mb-0.5">
                Day {activeDay.day} Stops &amp; Navigation
              </span>
              <h3 className="text-base font-bold text-white font-display">
                {activeDay.title}
              </h3>
            </div>

            {/* Day Multi-Stop Route Button */}
            {dayRouteUrl && (
              <a
                href={dayRouteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-coral-500/20 via-coral-500/10 to-amber-500/20 hover:from-coral-500/30 hover:to-amber-500/30 border border-coral-500/35 text-coral-300 hover:text-white text-xs font-bold transition-all shadow-glow group"
                title="Open Google Maps with hotel/origin and all stops in sequential driving order"
              >
                <Route className="w-3.5 h-3.5 text-coral-400 group-hover:scale-110 transition-transform" />
                <span>
                  Open Day {activeDay.day} Route ({activeDay.activities?.length || 0} Stops)
                </span>
                <ExternalLink className="w-3 h-3 text-coral-400/80 group-hover:text-white" />
              </a>
            )}
          </div>

          {/* Visual Inline Route Sequence */}
          {(routeStart || routeEnd || activeDay.activities?.length > 0) && (
            <div className="flex flex-wrap items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-ink-950/70 border border-white/5 text-[11px] text-slate-300">
              <span className="font-bold text-teal-400 mr-1">Route Order:</span>
              {routeStart && (
                <>
                  <span className="px-2 py-0.5 rounded-md bg-teal-500/15 text-teal-300 font-semibold">
                    {routeStartLabel}
                  </span>
                  <span className="text-slate-500">→</span>
                </>
              )}
              {activeDay.activities?.map((act, idx) => (
                <React.Fragment key={idx}>
                  <span className="px-2 py-0.5 rounded-md bg-white/5 text-slate-200 font-medium truncate max-w-[160px]">
                    {idx + 1}. {cleanVenueTitle(act.title) || act.title}
                  </span>
                  {(idx < activeDay.activities.length - 1 || routeEnd) && (
                    <span className="text-slate-500">→</span>
                  )}
                </React.Fragment>
              ))}
              {routeEnd && (
                <span className="px-2 py-0.5 rounded-md bg-coral-500/15 text-coral-300 font-semibold">
                  {routeEndLabel}
                </span>
              )}
            </div>
          )}

          <div className="space-y-3">
            {activeDay.activities?.map((act, i) => (
              <div key={i} className="space-y-2">
                {act.travelFromPrev && (
                  <div className="flex items-center gap-2 pl-4 text-[11px] text-teal-300/90">
                    <span className="w-px h-3 bg-teal-500/30 ml-2 mr-1" />
                    <Route className="w-3 h-3 text-teal-400 shrink-0" />
                    <span>{act.travelFromPrev}</span>
                  </div>
                )}
                <div className="p-4 rounded-2xl bg-ink-900/70 border border-white/5 flex items-start justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-coral-500/20 border border-coral-500/35 text-coral-400 text-[10px] font-bold flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-teal-500/10 text-teal-400 font-mono text-[10px] font-bold">
                        {act.time}
                      </span>
                      {act.duration && (
                        <span className="px-2 py-0.5 rounded-md bg-white/5 text-slate-300 text-[10px] font-semibold">
                          {act.duration}
                        </span>
                      )}
                      <h4 className="text-xs sm:text-sm font-bold text-white">{act.title}</h4>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {act.description}
                    </p>
                    <div className="pt-1.5">
                      {(() => {
                        const venueQuery = buildExactVenueQuery(
                          act.title,
                          act.googleMapsQuery || act.location,
                          itinerary.destination
                        );
                        const cleanVenue = cleanVenueTitle(act.title);
                        let displayLoc = cleanVenueTitle(act.location || itinerary.destination || '');
                        if (
                          cleanVenue &&
                          !displayLoc.toLowerCase().includes(cleanVenue.toLowerCase()) &&
                          displayLoc.toLowerCase() !== cleanVenue.toLowerCase()
                        ) {
                          displayLoc = `${cleanVenue}, ${displayLoc}`;
                        }
                        return (
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                              venueQuery
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-coral-500/10 hover:bg-coral-500/20 border border-coral-500/25 text-[11px] font-semibold text-coral-400 hover:text-coral-300 transition-all group shadow-sm"
                            title={`Open exact venue in Google Maps: ${venueQuery}`}
                          >
                            <MapPin className="w-3 h-3 text-coral-400 group-hover:scale-110 transition-transform shrink-0" />
                            <span className="truncate max-w-[260px] sm:max-w-md">{displayLoc}</span>
                            <ExternalLink className="w-2.5 h-2.5 text-coral-400/70 group-hover:text-coral-300 shrink-0" />
                          </a>
                        );
                      })()}
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-bold text-white">
                      {act.cost > 0 ? formatCurrency(act.cost) : 'Free'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Overnight Stay / Where to Sleep Recommendation */}
          {activeDay.overnightStay && activeDay.overnightStay.name && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-500/10 via-ink-900/90 to-teal-500/10 border border-indigo-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 flex items-center justify-center shrink-0">
                  <BedDouble className="w-5 h-5" />
                </div>
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-300">
                      Overnight Stay (Night {activeDay.day})
                    </span>
                    {activeDay.overnightStay.type && (
                      <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-semibold text-slate-300">
                        {activeDay.overnightStay.type}
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-white truncate">
                    {activeDay.overnightStay.name}
                  </h4>
                  {activeDay.overnightStay.reason && (
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {activeDay.overnightStay.reason}
                    </p>
                  )}
                  <div className="pt-1">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        activeDay.overnightStay.googleMapsQuery ||
                          `${activeDay.overnightStay.name}, ${activeDay.overnightStay.area || itinerary.destination}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-[11px] font-semibold text-indigo-300 hover:text-white transition-all"
                    >
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span>{activeDay.overnightStay.area || activeDay.overnightStay.name}</span>
                      <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                    </a>
                  </div>
                </div>
              </div>

              {activeDay.overnightStay.estimatedPricePerNight > 0 && (
                <div className="text-left sm:text-right shrink-0">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    Est. / Night
                  </span>
                  <span className="text-sm font-extrabold text-white">
                    {formatCurrency(activeDay.overnightStay.estimatedPricePerNight, itinerary.currency)}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
        );
      })()}
    </div>
  );
};
