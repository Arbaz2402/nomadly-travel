import React from 'react';
import { Sparkles, Compass } from 'lucide-react';
import { useAITripPlanner } from '../../hooks/useAITripPlanner';
import { TripPreferencesCard } from '../../components/ai/TripPreferencesCard';
import { GeneratedItineraryView } from '../../components/ai/GeneratedItineraryView';

export const AITripPlannerPage = () => {
  const {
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
    itinerary,
    exporting,
    activeDayIndex,
    setActiveDayIndex,
    handleGenerate,
    handleRefine,
    handleExportToJourney,
  } = useAITripPlanner();

  return (
    <div className="min-h-screen pb-16">
      {/* Compact Top Header */}
      <div className="border-b border-white/10 bg-gradient-to-b from-ink-900/90 to-ink-950 py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-coral-500/15 border border-coral-500/30 flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5 text-coral-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-display">
                  Custom Itinerary Planner
                </h1>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-coral-500/10 border border-coral-500/25 text-[10px] font-bold uppercase tracking-wider text-coral-400">
                  Route-Ordered
                </span>
              </div>
              <p className="text-slate-400 text-xs">
                Plan any 1–30 day trip with route-ordered stops, transit times, overnight stays, and Google Maps directions.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Horizontal Workspace */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        <TripPreferencesCard
          destination={destination}
          setDestination={setDestination}
          departureCity={departureCity}
          setDepartureCity={setDepartureCity}
          stayLocation={stayLocation}
          setStayLocation={setStayLocation}
          days={days}
          setDays={setDays}
          travelersCount={travelersCount}
          setTravelersCount={setTravelersCount}
          budgetStyle={budgetStyle}
          setBudgetStyle={setBudgetStyle}
          transportMode={transportMode}
          setTransportMode={setTransportMode}
          pace={pace}
          setPace={setPace}
          foodPreference={foodPreference}
          setFoodPreference={setFoodPreference}
          groupType={groupType}
          setGroupType={setGroupType}
          selectedInterests={selectedInterests}
          toggleInterest={toggleInterest}
          customPrompt={customPrompt}
          setCustomPrompt={setCustomPrompt}
          generating={generating}
          onGenerate={handleGenerate}
        />

        {/* Full-Width Output Preview */}
        <div>
          {generating ? (
            <div className="glass-panel rounded-3xl border border-white/10 p-10 text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-coral-500/10 border border-coral-500/20 text-coral-400 mx-auto flex items-center justify-center animate-pulse">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-white font-display">
                Building Your {days}-Day {destination} Itinerary
              </h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Ordering stops along the shortest route, calculating transit times, and picking overnight stays...
              </p>
            </div>
          ) : !itinerary ? (
            <div className="glass-panel rounded-3xl border border-white/10 p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-ink-900 border border-white/10 flex items-center justify-center shrink-0">
                  <Compass className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-display">Ready to Build Your Journey</h3>
                  <p className="text-xs text-slate-400">
                    Set your destination, route origin, and preferences above, then click Generate Itinerary.
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleGenerate()}
                className="px-5 py-2.5 rounded-xl bg-ink-900 hover:bg-ink-850 border border-white/10 text-xs font-bold text-slate-200 transition-colors shrink-0"
              >
                Try Sample (Goa in 3 Days)
              </button>
            </div>
          ) : (
            <GeneratedItineraryView
              itinerary={itinerary}
              activeDayIndex={activeDayIndex}
              setActiveDayIndex={setActiveDayIndex}
              exporting={exporting}
              generating={generating}
              onRefine={handleRefine}
              onExportToJourney={handleExportToJourney}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default AITripPlannerPage;
