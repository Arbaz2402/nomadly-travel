import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ApiClient } from '../services/api';
import { useToast } from '../context/ToastContext';
import { useAuthStore } from '../store/authStore';

export const useAITripPlanner = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { user, openAuthModal } = useAuthStore();

  const [destination, setDestination] = useState('Goa');
  const [departureCity, setDepartureCity] = useState('');
  const [stayLocation, setStayLocation] = useState('');
  const [days, setDays] = useState(3);
  const [travelersCount, setTravelersCount] = useState(2);
  const [budgetStyle, setBudgetStyle] = useState('moderate');
  const [transportMode, setTransportMode] = useState('car');
  const [pace, setPace] = useState('balanced');
  const [foodPreference, setFoodPreference] = useState('any');
  const [groupType, setGroupType] = useState('couple');
  const [selectedInterests, setSelectedInterests] = useState(['sightseeing', 'culture', 'food']);
  const [customPrompt, setCustomPrompt] = useState('');

  const [generating, setGenerating] = useState(false);
  const [itinerary, setItinerary] = useState(null);
  const [exporting, setExporting] = useState(false);
  const [activeDayIndex, setActiveDayIndex] = useState(0);

  const toggleInterest = (id) => {
    if (selectedInterests.includes(id)) {
      setSelectedInterests(selectedInterests.filter((item) => item !== id));
    } else {
      setSelectedInterests([...selectedInterests, id]);
    }
  };

  const runGeneration = async (refinementText = '') => {
    if (!destination.trim()) {
      showToast('Please enter a destination', 'error');
      return;
    }

    const safeDays = Math.min(30, Math.max(1, Number(days) || 3));

    try {
      setGenerating(true);
      const isRefinement = Boolean(refinementText.trim() && itinerary);
      const res = await ApiClient.generateAIItinerary({
        destination: destination.trim(),
        departureCity: departureCity.trim(),
        stayLocation: stayLocation.trim(),
        days: safeDays,
        travelersCount: Number(travelersCount),
        budgetStyle,
        transportMode,
        pace,
        foodPreference,
        groupType,
        interests: selectedInterests,
        customPrompt: customPrompt.trim(),
        refinement: refinementText.trim(),
        ...(isRefinement ? { currentItinerary: itinerary } : {}),
      });

      if (res.success && res.data) {
        setItinerary(res.data);
        if (!isRefinement) {
          setActiveDayIndex(0);
        } else {
          setActiveDayIndex((prev) =>
            Math.min(prev, Math.max(0, (res.data.days?.length || 1) - 1))
          );
        }
        showToast(
          isRefinement ? 'Itinerary refined!' : 'Itinerary generated!',
          'success'
        );
      }
    } catch (err) {
      console.warn('AI Itinerary error:', err.message);
      showToast(err.message || 'Failed to generate itinerary. Please try again.', 'error');
    } finally {
      setGenerating(false);
    }
  };

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    await runGeneration('');
  };

  const handleRefine = async (refinementText) => {
    if (!refinementText || !refinementText.trim()) return;
    await runGeneration(refinementText);
  };

  const handleExportToJourney = async () => {
    if (!user) {
      showToast('Please sign in to save this itinerary to your personal journeys workspace.', 'info');
      if (openAuthModal) openAuthModal('signin');
      return;
    }

    if (!itinerary) return;

    try {
      setExporting(true);
      const res = await ApiClient.exportAIItineraryToJourney({
        title: itinerary.title || `Trip to ${itinerary.destination}`,
        destination: itinerary.destination,
        days: itinerary.days,
        travelersCount: itinerary.travelersCount,
        estimatedTotalBudget: itinerary.estimatedTotalBudget,
      });

      if (res.success && res.data?.tripId) {
        showToast('Itinerary saved to My Journeys!', 'success');
        navigate(`/journeys/${res.data.tripId}`);
      }
    } catch (err) {
      showToast(err.message || 'Failed to export to journey', 'error');
    } finally {
      setExporting(false);
    }
  };

  return {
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
  };
};
