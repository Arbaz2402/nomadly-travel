import {
  CURATED_DESTINATIONS_DATA,
  generateDynamicMultiDayFallback,
} from './curatedDestinations.js';

/**
 * Strips common activity prefix actions to extract the genuine venue / landmark name
 */
export const cleanVenueTitle = (rawTitle = '') => {
  if (!rawTitle) return '';
  return String(rawTitle)
    .replace(
      /^(departure from|depart from|departing from|return to|returning to|drive to|drive back to|travel to|arrival in|arrival at|arrive at|check-in at|check in at|check-out from|check out from|stay at|stay in|overnight at|resort leisure day at|resort leisure day|leisure day at|lunch at|dinner at|breakfast at|brunch at|evening snacks at|tea and snacks at|coffee at|visit to|explore|tour of|guided tour of|morning walk at|sunset at|sunrise at|trek to|hike to|stop at|relax at)\s+/i,
      ''
    )
    .trim();
};

/**
 * Synthesizes an exact, unambiguous venue location query for Google Maps navigation
 */
export const buildExactVenueQuery = (title = '', location = '', destination = '') => {
  const venue = cleanVenueTitle(title);
  const loc = (location || '').trim();
  const dest = (destination || '').trim();

  const parts = [];

  if (loc && venue && loc.toLowerCase().includes(venue.toLowerCase())) {
    parts.push(loc);
  } else {
    if (venue && (!dest || venue.toLowerCase() !== dest.toLowerCase())) {
      parts.push(venue);
    }
    if (
      loc &&
      (!dest || loc.toLowerCase() !== dest.toLowerCase()) &&
      (!venue || !venue.toLowerCase().includes(loc.toLowerCase()))
    ) {
      parts.push(loc);
    }
  }

  const hasDetailedAddress = /,/.test(loc) || /\bindia\b/i.test(loc);
  if (dest && !hasDetailedAddress && !parts.some((p) => p.toLowerCase().includes(dest.toLowerCase()))) {
    parts.push(dest);
  }

  return parts.join(', ') || loc || dest;
};

/**
 * Calls Gemini API with fallback models to synthesize a custom multi-day travel itinerary
 */
export const synthesizeGeminiItinerary = async ({
  destination,
  departureCity = '',
  stayLocation = '',
  days,
  travelersCount,
  budgetStyle,
  interests,
  transportMode = 'car',
  pace = 'balanced',
  foodPreference = 'any',
  groupType = 'couple',
  refinement = '',
  customPrompt,
  currentItinerary = null,
}) => {
  const geminiApiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!geminiApiKey) return null;

  const customPromptClause = customPrompt
    ? `\nSPECIAL TRAVELER INSTRUCTION / CUSTOM PROMPT (MUST PRESERVE):\n"${customPrompt}"\n-> You MUST heavily tailor the itinerary, activities, food choices, locations, and pace to strictly accommodate this specific traveler request!\n`
    : '';

  const isSurgicalRefine = Boolean(refinement && currentItinerary && Array.isArray(currentItinerary.days));
  const refinementClause = isSurgicalRefine
    ? `\nSURGICAL REFINEMENT MODE (EDIT EXISTING ITINERARY ONLY):\nThe traveler wants ONLY this specific change applied to their existing itinerary:\n"${refinement}"\n-> Keep ALL unaffected days, stops, timings, overnight stays, and all traveler filters/custom prompt ("${customPrompt || 'none'}") INTACT. Only modify what the refinement explicitly asks for.\nEXISTING ITINERARY JSON TO EDIT:\n${JSON.stringify({
        title: currentItinerary.title,
        overview: currentItinerary.overview,
        estimatedTotalBudget: currentItinerary.estimatedTotalBudget,
        currency: currentItinerary.currency || 'INR',
        recommendedStayArea: currentItinerary.recommendedStayArea,
        localTips: currentItinerary.localTips,
        days: currentItinerary.days,
      })}\n`
    : refinement
    ? `\nREFINEMENT REQUEST ON PLAN:\n"${refinement}"\n-> Adjust the itinerary specifically to satisfy this refinement while keeping all filters above.\n`
    : '';

  const originClause = departureCity
    ? `\nDEPARTURE / ORIGIN CITY: "${departureCity}"\n-> Day 1 MUST account for departing from "${departureCity}" and arriving in "${destination}" (check-in / bag drop at stay, then nearby stops). The final Day ${days} MUST sequence stops conveniently on the way back toward "${departureCity}".`
    : '';

  const stayClause = stayLocation
    ? `\nBASE HOTEL / STAY AREA: "${stayLocation}" (in ${destination})\n-> Anchor every day's loop at "${stayLocation}".`
    : `\nBASE HOTEL / STAY AREA: Pick one convenient central neighborhood as "recommendedStayArea" and anchor every day's loop there.`;

  const personalizationClause = `
TRAVELER PROFILE & STYLE:
- Group Type: ${groupType} (tailor accessibility, walkability, and vibe accordingly)
- Transport Mode: ${transportMode} (tailor drive times, parking/scenic pitstops, or transit hubs accordingly)
- Trip Pace: ${pace} (relaxed = 2-3 unhurried stops/day; balanced = 3-4 stops/day; packed = 5+ stops/day)
- Dietary / Food Preference: ${foodPreference} (ONLY recommend restaurants and dishes matching "${foodPreference}")`;

  const prompt = `You are Nomadly's travel itinerary planner. Create a realistic and practical ${days}-day travel itinerary for "${destination}" for ${travelersCount} traveler(s) with a ${budgetStyle} budget style.
Traveler Interests: ${Array.isArray(interests) ? interests.join(', ') : interests}.${personalizationClause}${originClause}${stayClause}${customPromptClause}${refinementClause}

CRITICAL REQUIREMENTS:
- Provide REAL landmarks, specific genuine restaurant names, accurate neighborhood names, and authentic local sights for "${destination}".
- REALISTIC & REACHABLE TIMINGS (NO TELEPORTING): Account for actual road/driving distances and traffic between cities and stops (e.g., Bangalore to Coorg is ~5.5–6 hrs, Coorg to Kabini is ~2.5–3 hrs, Kabini to Chikmagalur is ~4.5–5 hrs). Ensure consecutive activity start times strictly respect actual travel time + visit duration so every stop is realistically reachable.
- GEOGRAPHIC IN-LINE ROUTE ORDERING (NO ZIGZAGGING): Order each day's activities along a single shortest, logical geographic corridor starting from the stay/hotel in the morning, moving sequentially to nearby inline stops, and looping back toward the hotel/stay in the evening (or toward "${departureCity || 'departure'}" on the final day). Group nearby attractions on the same day so the traveler never backtracks across town.
- TRANSIT & DURATION CONTEXT: Include "travelFromPrev" (realistic drive/walk time & distance from the previous stop or hotel, e.g. "~5.5 hrs drive (255 km) from Bangalore" or "15 min drive (6 km) from hotel") and "duration" (e.g. "1.5 hrs") for every activity.
- OVERNIGHT STAY / WHERE TO SLEEP: Every day BEFORE the final return day (day 1 through day ${days - 1}) MUST include an "overnightStay" object recommending a real hotel, resort, or homestay matching the "${budgetStyle}" budget style near that evening's last stop and convenient for the next morning's route. On the final return day (day ${days}), set "overnightStay" to null if returning home.
- EVERY SINGLE DAY MUST BE COMPLETELY UNIQUE. Never repeat activity names, locations, or descriptions across different days.
${customPrompt ? `- Strictly prioritize the traveler's custom request: "${customPrompt}"` : ''}
- Include authentic local dishes, practical timings, and realistic costs in INR.
- EXACT CLEAN VENUE LOCATIONS: "location" MUST be a clean place/venue name with its area (e.g., "Raintree Restaurant, Madikeri", "Dubare Elephant Camp, Kushalnagar", "Bangalore, Karnataka"). NEVER put action words like "Departure from" or "Lunch at" inside "location"!
- "googleMapsQuery" MUST be the full exact searchable venue name with area, city, and country for Google Maps navigation.

Return ONLY a valid JSON object without Markdown backticks or prose, adhering to this structure:
{
  "title": "Trip Title",
  "overview": "2-sentence summary of the itinerary highlights",
  "estimatedTotalBudget": 45000,
  "currency": "INR",
  "recommendedStayArea": "Specific neighborhood name with explanation",
  "localTips": ["Tip 1", "Tip 2", "Tip 3"],
  "days": [
    {
      "day": 1,
      "title": "Day 1 Theme Title",
      "activities": [
        {
          "time": "09:30",
          "duration": "1.5 hrs",
          "travelFromPrev": "15 min drive (5 km) from hotel",
          "title": "Activity Name",
          "category": "sightseeing",
          "location": "Exact Venue Name, Area",
          "googleMapsQuery": "Exact Venue Name, Area, ${destination}, India",
          "cost": 500,
          "description": "Practical description, what to see/order, and timing tips"
        }
      ],
      "overnightStay": {
        "name": "Specific Real Hotel, Resort, or Homestay Name",
        "area": "Town / Neighborhood",
        "type": "Boutique Resort",
        "estimatedPricePerNight": 4500,
        "googleMapsQuery": "Exact Hotel Name, Area, India",
        "reason": "Near your last evening stop and well-placed for tomorrow morning's first drive."
      }
    }
  ]
}`;

  const modelsToTry = [
    'gemini-2.5-flash',
    'gemini-2.0-flash',
    'gemini-flash-latest',
    'gemini-3.1-flash-lite-preview',
  ];

  for (const model of modelsToTry) {
    const modelStartTime = Date.now();
    try {
      const apiEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiApiKey}`;
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(days > 7 ? 45000 : 18000),
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: Math.min(16384, Math.max(4096, days * 900)),
            responseMimeType: 'application/json',
          },
        }),
      });

      if (response.ok) {
        const result = await response.json();
        let rawText = result.candidates?.[0]?.content?.parts?.[0]?.text;
        if (rawText) {
          rawText = rawText.replace(/```json/gi, '').replace(/```/g, '').trim();
          const parsed = JSON.parse(rawText);
          console.log(`[Gemini API] Generated itinerary via ${model} in ${Date.now() - modelStartTime}ms`);
          return { itinerary: parsed, model };
        }
      } else {
        console.warn(`[Gemini API] Model ${model} HTTP ${response.status} (${Date.now() - modelStartTime}ms)`);
      }
    } catch (modelErr) {
      console.warn(`[Gemini API] Model ${model} failed (${Date.now() - modelStartTime}ms):`, modelErr.message);
    }
  }

  return null;
};

/**
 * Synthesizes a swap / replacement activity with Gemini
 */
export const synthesizeActivityReplacement = async ({
  destination,
  currentActivity,
  userPrompt,
  dayTitle,
  stayLocation,
  existingActivities = [],
}) => {
  const geminiApiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  const actTitle = currentActivity.title || 'Current Activity';
  const actCategory = currentActivity.category || 'sightseeing';
  const actTime = currentActivity.startTime || currentActivity.time || '14:00';
  const actLocation = currentActivity.location?.name || currentActivity.location || '';
  const actDesc = currentActivity.description || '';

  if (geminiApiKey) {
    const stayClause = stayLocation
      ? `\nTRAVELER'S STAY / RESORT BASE:\n"${stayLocation}" (The traveler is staying here!)\n-> Proximity rule: pick a replacement in the close vicinity of "${stayLocation}"!\n`
      : '';

    const dedupeClause =
      Array.isArray(existingActivities) && existingActivities.length > 0
        ? `\nALREADY SCHEDULED ACTIVITIES (STRICTLY FORBIDDEN TO REPEAT):\n${existingActivities.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n`
        : '';

    const prompt = `You are Nomadly's world-class AI travel concierge. A traveler is customizing their itinerary for "${destination}".
They want to REPLACE the following scheduled activity:
- Title: "${actTitle}"
- Category: "${actCategory}"
- Time: "${actTime}"
- Location: "${actLocation}"
- Description: "${actDesc}"
${dayTitle ? `- Day Context: "${dayTitle}"` : ''}${stayClause}${dedupeClause}

TRAVELER'S EXACT INSTRUCTION:
"${userPrompt}"

Return ONLY a valid JSON object without markdown or prose:
{
  "title": "Specific replacement activity name",
  "category": "sightseeing",
  "location": "Exact Venue Name, Area",
  "googleMapsQuery": "Exact Venue Name, Area, ${destination}, India",
  "startTime": "${actTime}",
  "endTime": "16:00",
  "estimatedCost": 500,
  "description": "Engaging description explaining why this is a fantastic alternative matching their preference"
}`;

    const modelsToTry = [
      'gemini-3.1-flash-lite',
      'gemini-3.8-flash',
      'gemini-3.1-flash-lite-preview',
      'gemini-flash-latest',
    ];

    for (const model of modelsToTry) {
      try {
        const apiEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiApiKey}`;
        const response = await fetch(apiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(9000),
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.4,
              maxOutputTokens: 1200,
              responseMimeType: 'application/json',
            },
          }),
        });

        if (response.ok) {
          const result = await response.json();
          let rawText = result.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawText) {
            rawText = rawText.replace(/```json/gi, '').replace(/```/g, '').trim();
            return JSON.parse(rawText);
          }
        }
      } catch (err) {
        console.warn(`[Gemini API] modifyActivity ${model} attempt error:`, err.message);
      }
    }
  }

  // Fallback if AI was offline or unconfigured
  return {
    title: `Curated Alternative in ${destination}`,
    category: 'sightseeing',
    location: `${destination} City Center`,
    googleMapsQuery: `${destination}, India`,
    startTime: actTime,
    endTime: '16:00',
    estimatedCost: 300,
    description: `Customized experience in ${destination} based on your preference: "${userPrompt}".`,
  };
};

/**
 * Fallback to curated catalog
 */
export const getCuratedDestinationFallback = (destKey, cleanDest, days, travelersCount, budgetStyle) => {
  const requestedDays = Math.min(30, Math.max(1, Number(days) || 3));
  const isSingleCity = destKey.split(/[\s,→-]+/).filter(Boolean).length <= 2;

  let curated = CURATED_DESTINATIONS_DATA[destKey];
  if (!curated && isSingleCity) {
    const matchingKey = Object.keys(CURATED_DESTINATIONS_DATA).find(
      (k) => destKey.includes(k) || k.includes(destKey)
    );
    if (matchingKey) curated = CURATED_DESTINATIONS_DATA[matchingKey];
  }

  if (curated && (curated.days || []).length >= requestedDays) {
    const daysSlice = (curated.days || []).slice(0, requestedDays);
    return {
      title: curated.title || `Ultimate Escape to ${cleanDest}`,
      overview: curated.overview,
      estimatedTotalBudget: curated.estimatedTotalBudget || 25000 * Number(travelersCount),
      currency: 'INR',
      recommendedStayArea: curated.recommendedStayArea || 'Central District',
      localTips: curated.localTips || ['Book attractions in advance', 'Use verified cabs'],
      days: daysSlice,
      source: 'nomadly-curated-intelligence',
    };
  }

  const dynamicPlan = generateDynamicMultiDayFallback(cleanDest, requestedDays, travelersCount, budgetStyle);
  return {
    title: dynamicPlan.title,
    overview: dynamicPlan.overview,
    estimatedTotalBudget: dynamicPlan.estimatedTotalBudget,
    currency: 'INR',
    recommendedStayArea: dynamicPlan.recommendedStayArea,
    localTips: dynamicPlan.localTips,
    days: dynamicPlan.days,
    source: 'nomadly-dynamic-generator',
  };
};
