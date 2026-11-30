/**
 * Google Maps URL and venue query builder utilities
 * Formats venue titles, constructs clean search queries, and builds multi-stop navigation URLs.
 */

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
 * Constructs a chained Google Maps directions link connecting all stops for a specific day,
 * optionally anchored at a departure city and/or hotel/stay base with evening return loop.
 */
export const getGoogleMapsRouteUrl = (activities = [], destination = '', options = {}) => {
  if (!activities || activities.length === 0) return null;
  const venueStops = activities
    .map((a) => buildExactVenueQuery(a.title, a.googleMapsQuery || a.location, destination))
    .filter(Boolean);

  if (venueStops.length === 0) return null;

  const { startPoint, endPoint } = options || {};
  const stops = [];
  if (startPoint) stops.push(startPoint);
  venueStops.forEach((s) => {
    if (stops[stops.length - 1] !== s) stops.push(s);
  });
  if (endPoint && stops[stops.length - 1] !== endPoint) {
    stops.push(endPoint);
  }

  if (stops.length === 1) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stops[0])}`;
  }
  const path = stops.slice(0, 10).map((s) => encodeURIComponent(s)).join('/');
  return `https://www.google.com/maps/dir/${path}`;
};

/**
 * Constructs a multi-stop Google Maps directions link covering all unique highlights across the trip,
 * anchored at departureCity (origin & return) when provided.
 */
export const getAllTripStopsRouteUrl = (days = [], destination = '', options = {}) => {
  if (!days || days.length === 0) return null;
  const allStops = [];
  days.forEach((d) => {
    d.activities?.forEach((a) => {
      const query = buildExactVenueQuery(a.title, a.googleMapsQuery || a.location, destination);
      if (query && !allStops.includes(query)) {
        allStops.push(query);
      }
    });
  });
  if (allStops.length === 0) return null;

  const { departureCity } = options || {};
  const cleanOrigin = (departureCity || '').trim();

  let finalStops = allStops;
  if (cleanOrigin) {
    const filtered = allStops.filter(
      (s) => !s.toLowerCase().startsWith(cleanOrigin.toLowerCase())
    );
    finalStops = [cleanOrigin, ...filtered.slice(0, 8), cleanOrigin];
  } else {
    finalStops = allStops.slice(0, 10);
  }

  if (finalStops.length === 1) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(finalStops[0])}`;
  }
  return `https://www.google.com/maps/dir/${finalStops.map((s) => encodeURIComponent(s)).join('/')}`;
};
