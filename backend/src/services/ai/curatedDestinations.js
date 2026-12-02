// Curated authentic destination data and dynamic fallback engine
export const CURATED_DESTINATIONS_DATA = {
  coorg: {
    title: 'Coorg (Kodagu) Coffee Highlands & Mist Valley Retreat',
    overview:
      'Experience the Scotland of India with lush Arabica coffee plantations, cascading waterfalls, Tibetan monastery bells, and authentic Kodava cuisine.',
    estimatedTotalBudget: 36000,
    recommendedStayArea: 'Madikeri / Suntikoppa Coffee Estates',
    localTips: [
      'Carry light woolens as evenings get chilly in the hills.',
      'Buy authentic single-origin estate coffee, homemade chocolates, and Coorg honey from local growers in Madikeri.',
      'Visit Dubare Elephant Camp in the morning before 10 AM for bathing and feeding sessions.',
    ],
    days: [
      {
        day: 1,
        title: 'Madikeri Heritage & Golden Sunset at Raja Seat',
        activities: [
          {
            time: '10:00',
            title: 'Madikeri Fort & Palace Museum Walk',
            category: 'culture',
            location: 'Madikeri Town',
            googleMapsQuery: 'Madikeri Fort, Madikeri, Coorg, Karnataka, India',
            cost: 50,
            description:
              'Explore the 17th-century fort built by Mudduraja, featuring stone elephant sentinels and colonial artifacts.',
          },
          {
            time: '13:00',
            title: 'Authentic Kodava Lunch at Raintree Restaurant',
            category: 'restaurant',
            location: 'Pension Lane, Madikeri',
            googleMapsQuery: 'Raintree Restaurant Madikeri Coorg',
            cost: 950,
            description:
              'Taste authentic Coorg delicacies including Kadambuttu (steamed rice dumplings) and flavorful vegetable or mushroom curry.',
          },
          {
            time: '16:30',
            title: 'Sunset Panorama at Raja Seat & Musical Fountains',
            category: 'sightseeing',
            location: 'Raja Seat Garden, Madikeri',
            googleMapsQuery: 'Raja Seat Garden Madikeri Coorg Karnataka',
            cost: 40,
            description:
              'Golden hour view overlooking rolling mist-clad valleys where Kodagu kings once relaxed with their queens.',
          },
        ],
      },
      {
        day: 2,
        title: 'Cascading Waterfalls & Estate Coffee Plantation Trail',
        activities: [
          {
            time: '09:00',
            title: 'Abbey Falls Nature Walk & Hanging Bridge',
            category: 'sightseeing',
            location: 'Abbey Falls Road, Madikeri',
            googleMapsQuery: 'Abbey Falls Madikeri Coorg Karnataka',
            cost: 50,
            description:
              'Walk through private spice groves to witness the Kaveri tributary plunging 70 feet down volcanic granite rocks.',
          },
          {
            time: '12:00',
            title: 'Guided Coffee & Cardamom Plantation Tasting Walk',
            category: 'activities',
            location: 'Suntikoppa Coffee Estate, Coorg',
            googleMapsQuery: 'Suntikoppa Coffee Estate Coorg Karnataka',
            cost: 600,
            description:
              'Learn bean-to-cup harvesting of Arabica and Robusta, smell fresh wild vanilla pods, and enjoy fresh estate-brewed coffee.',
          },
          {
            time: '15:30',
            title: 'Dubare Elephant Camp River Raft & Interaction',
            category: 'activities',
            location: 'Kaveri River Bank, Dubare, Kushalnagar',
            googleMapsQuery: 'Dubare Elephant Camp Kushalnagar Coorg Karnataka',
            cost: 400,
            description:
              'Cross the Kaveri river by boat to observe rescued elephants, interactive bathing, and conservation talks.',
          },
        ],
      },
      {
        day: 3,
        title: 'Tibetan Golden Temple & Nisargadhama Bamboo Forest',
        activities: [
          {
            time: '10:00',
            title: 'Namdroling Monastery (Golden Temple) Bylakuppe',
            category: 'culture',
            location: 'Namdroling Monastery, Bylakuppe',
            googleMapsQuery: 'Namdroling Monastery Golden Temple Bylakuppe Karnataka',
            cost: 0,
            description:
              'Marvel at 40-foot gilded Buddha statues, intricate Tibetan thangka murals, and the tranquil sounds of chanting monks.',
          },
          {
            time: '13:30',
            title: 'Tibetan Momos & Thukpa Feast at Camp 1',
            category: 'restaurant',
            location: 'Golden Temple Market, Bylakuppe',
            googleMapsQuery: 'Golden Temple Market Bylakuppe Karnataka',
            cost: 500,
            description:
              'Sample authentic hand-pinched steamed Tibetan momos, tingling chili sauce, and hot noodle broth.',
          },
          {
            time: '15:30',
            title: 'Kaveri Nisargadhama Island & Deer Park',
            category: 'activities',
            location: 'Nisargadhama Island, Kushalnagar',
            googleMapsQuery: 'Kaveri Nisargadhama Kushalnagar Coorg Karnataka',
            cost: 150,
            description:
              'Stroll across a hanging rope bridge to an ecological delta island surrounded by thick bamboo groves and teak trees.',
          },
        ],
      },
      {
        day: 4,
        title: 'Mandalpatti 4x4 Peak Safari & Talakaveri Holy Origin',
        activities: [
          {
            time: '06:00',
            title: 'Sunrise Jeep Safari to Mandalpatti Viewpoint',
            category: 'activities',
            location: 'Pushpagiri Wildlife Sanctuary',
            cost: 1800,
            description:
              'Thrilling 4WD off-road ride to 4,000+ feet altitude above the clouds for 360-degree mountain views.',
          },
          {
            time: '11:00',
            title: 'Talakaveri Brahmagiri Hill & Holy Kaveri Spring',
            category: 'sightseeing',
            location: 'Brahmagiri Hills, Bhagamandala',
            cost: 0,
            description:
              'Visit the sacred birthplace of river Kaveri and climb the steps of Brahmagiri peak for panoramic valley views.',
          },
          {
            time: '14:30',
            title: 'Coorg Artisanal Spices & Homemade Chocolate Shopping',
            category: 'shopping',
            location: 'Madikeri Bazaar',
            cost: 1200,
            description:
              'Handpick fresh green cardamom, black pepper, bird-eye chilies, and dark artisanal estate chocolates to take home.',
          },
        ],
      },
    ],
  },
  goa: {
    title: 'Goa Coastal Getaway & Marine Adventure',
    overview:
      'A balanced blend of North Goa vibrant beach life and South Goa heritage Portuguese villas and pristine coves.',
    estimatedTotalBudget: 45000,
    recommendedStayArea: 'Candolim / Benaulim',
    localTips: [
      'Rent an automatic scooter or self-drive Thar for convenient coastal hopping.',
      'Carry cash for beach shacks as card connectivity can be intermittent on beaches.',
      'Head to Chapora Fort at 5:00 PM to catch golden hour over Vagator cliffs.',
    ],
    days: [
      {
        day: 1,
        title: 'Arrival & North Goa Coastline',
        activities: [
          {
            time: '11:00',
            title: 'Check-in & Anjuna Beach Promenade',
            category: 'sightseeing',
            location: 'Anjuna Beach',
            cost: 0,
            description:
              'Stroll along the rocky red headland and visit the legendary flea market promenade.',
          },
          {
            time: '13:30',
            title: 'Lunch at Curlies Beach Shack',
            category: 'restaurant',
            location: 'South Anjuna',
            cost: 1200,
            description:
              'Savor traditional Goan prawn curry with steamed rice and chilled kokum soda.',
          },
          {
            time: '17:00',
            title: 'Sunset at Chapora Fort (Dil Chahta Hai Point)',
            category: 'sightseeing',
            location: 'Vagator',
            cost: 0,
            description:
              'Climb the 17th-century ramparts overlooking Vagator and Morjim river mouth.',
          },
        ],
      },
      {
        day: 2,
        title: 'Grand Island Underwater & Scuba Exploration',
        activities: [
          {
            time: '07:30',
            title: 'Speedboat Transfer & Dolphin Sightseeing',
            category: 'activities',
            location: 'Sinquerim Jetty',
            cost: 2850,
            description:
              'Spot wild Indo-Pacific humpback dolphins en route to Grand Island dive sites.',
          },
          {
            time: '10:30',
            title: 'Guided Coral Reef Scuba Dive with PADI Instructor',
            category: 'activities',
            location: 'Grand Island',
            cost: 0,
            description:
              'Dive alongside reef fish, moray eels, and corals with full 4K underwater video included.',
          },
          {
            time: '15:30',
            title: 'Candolim Beach Water Sports & Relaxation',
            category: 'sightseeing',
            location: 'Candolim',
            cost: 800,
            description:
              'Enjoy parasailing and evening beach walks along the golden sands.',
          },
        ],
      },
      {
        day: 3,
        title: 'Old Goa Heritage & Latin Quarter Walk',
        activities: [
          {
            time: '10:00',
            title: 'Basilica of Bom Jesus & Se Cathedral',
            category: 'culture',
            location: 'Old Goa',
            cost: 150,
            description:
              'Explore the UNESCO World Heritage site and sacred relics of St. Francis Xavier.',
          },
          {
            time: '13:00',
            title: 'Fontainhas Latin Quarter Walking Tour',
            category: 'culture',
            location: 'Panaji',
            cost: 400,
            description:
              'Walk through colorful Portuguese colonial streets, tiled alleys, and heritage bakeries.',
          },
          {
            time: '18:00',
            title: 'Mandovi River Sunset Catamaran Cruise',
            category: 'sightseeing',
            location: 'Panjim Jetty',
            cost: 650,
            description:
              '1-hour sunset cruise with live Goan folk dance and music.',
          },
        ],
      },
    ],
  },
  udaipur: {
    title: 'Udaipur Royal Lakeside & Mewari Heritage',
    overview:
      'Experience the City of Lakes with royal palaces, lakeside dinners, and Aravali hill sunsets.',
    estimatedTotalBudget: 55000,
    recommendedStayArea: 'Lake Pichola Waterfront',
    localTips: [
      'Pre-book the Jagmandir boat charter during sunset hour.',
      'Dharohar Folk Dance at Bagore Ki Haveli starts at 7 PM; arrive 30 mins early.',
    ],
    days: [
      {
        day: 1,
        title: 'City Palace & Lake Pichola Solar Cruise',
        activities: [
          {
            time: '10:00',
            title: 'City Palace Complex & Crystal Gallery Tour',
            category: 'culture',
            location: 'City Palace, Udaipur',
            cost: 450,
            description:
              'Marvel at Mewar dynastic architecture, peacock courtyards, and mirror mosaics.',
          },
          {
            time: '16:00',
            title: 'Private Boat Charter to Jag Mandir Island',
            category: 'sightseeing',
            location: 'Lake Pichola',
            cost: 1850,
            description:
              'Glide past the Lake Palace and explore the island marble pavilions at golden hour.',
          },
        ],
      },
      {
        day: 2,
        title: 'Monsoon Palace & Saheliyon ki Bari',
        activities: [
          {
            time: '10:30',
            title: 'Saheliyon ki Bari & Royal Fountains Walk',
            category: 'sightseeing',
            location: 'Saheli Marg',
            cost: 100,
            description:
              'Stroll through the lush 18th-century garden built for royal maidens of honor.',
          },
          {
            time: '17:00',
            title: 'Sunset at Sajjangarh (Monsoon Palace)',
            category: 'sightseeing',
            location: 'Sajjangarh Fort',
            cost: 300,
            description:
              'Panoramic views over the entire Udaipur lake basin and Aravali hills from the hilltop.',
          },
        ],
      },
      {
        day: 3,
        title: 'Bagore Ki Haveli & Old Bazaar Artisan Walk',
        activities: [
          {
            time: '11:00',
            title: 'Jagdish Temple & Bada Bazaar Handicrafts',
            category: 'shopping',
            location: 'Old City, Udaipur',
            cost: 800,
            description:
              'Admire carved pillars at Jagdish Temple and browse Bandhani fabrics and silver artifacts.',
          },
          {
            time: '19:00',
            title: 'Dharohar Rajasthani Folk & Puppet Show',
            category: 'culture',
            location: 'Bagore Ki Haveli',
            cost: 200,
            description:
              'Vibrant live performance of Chari dance, Terha Taal, and fire stunts.',
          },
        ],
      },
    ],
  },
  dubai: {
    title: 'Dubai Futuristic Marvels & Desert Safari',
    overview:
      'Experience towering skyscrapers, mega-malls, and crimson sand dunes in the Emirates.',
    estimatedTotalBudget: 95000,
    recommendedStayArea: 'Dubai Marina / Downtown',
    localTips: [
      'Download the Nol card for convenient metro and tram transit.',
      'Dress modestly when visiting cultural mosques and traditional souks.',
    ],
    days: [
      {
        day: 1,
        title: 'Burj Khalifa & Downtown Dubai',
        activities: [
          {
            time: '14:00',
            title: 'The Dubai Mall & Underwater Zoo',
            category: 'shopping',
            location: 'Downtown Dubai',
            cost: 2500,
            description:
              'World largest shopping destination with 10-million liter walk-through aquarium.',
          },
          {
            time: '17:30',
            title: 'Burj Khalifa At The Top Observation Deck',
            category: 'sightseeing',
            location: '124th & 125th Floor',
            cost: 4200,
            description:
              'Sunset panoramic view over the Arabian Gulf from the tallest building in the world.',
          },
        ],
      },
      {
        day: 2,
        title: 'Red Dunes Safari & Bedouin BBQ',
        activities: [
          {
            time: '15:00',
            title: 'Lahbab Red Dunes 4x4 Dune Bashing',
            category: 'activities',
            location: 'Lahbab Desert',
            cost: 4500,
            description:
              'Heart-pumping dune bashing in Land Cruisers, sandboarding, and camel rides.',
          },
          {
            time: '19:00',
            title: 'Starlit Bedouin Dinner with Tanoura & Fire Show',
            category: 'culture',
            location: 'Desert Camp',
            cost: 0,
            description:
              '5-star Arabic grill buffet under the starry night sky with live cultural dances.',
          },
        ],
      },
      {
        day: 3,
        title: 'Old Dubai Creek & Marina Yacht Cruise',
        activities: [
          {
            time: '10:00',
            title: 'Abra Ride & Spice & Gold Souks',
            category: 'shopping',
            location: 'Deira & Bur Dubai',
            cost: 150,
            description:
              'Traditional wooden boat crossing across Dubai Creek to browse aromatic saffron and gold jewels.',
          },
          {
            time: '18:30',
            title: 'Dubai Marina Luxury Dinner Yacht Cruise',
            category: 'sightseeing',
            location: 'Dubai Marina Pier 7',
            cost: 3200,
            description:
              'Gliding past illuminated skyscraper towers and Ain Dubai Ferris Wheel with buffet dining.',
          },
        ],
      },
    ],
  },
  manali: {
    title: 'Manali Alpine Meadows, Snow Pass & Cedar Pine Valley',
    overview:
      'Immerse in the breathtaking Himalayas with high mountain passes, apple orchards, rushing rivers, and hot sulphur springs.',
    estimatedTotalBudget: 38000,
    recommendedStayArea: 'Old Manali / Vashisht',
    localTips: [
      'Permits are required for Rohtang Pass; Atal Tunnel is accessible throughout the year.',
      'Try fresh river trout fish and authentic Himachali Siddu bread.',
    ],
    days: [
      {
        day: 1,
        title: 'Old Manali Bohemian Cafes & Hadimba Temple',
        activities: [
          {
            time: '10:00',
            title: 'Hadimba Devi Ancient Wooden Temple',
            category: 'culture',
            location: 'Dhungri Forest',
            cost: 50,
            description:
              'Four-tiered wooden pagoda temple built in 1553 set amidst towering Himalayan cedar trees.',
          },
          {
            time: '13:30',
            title: 'Riverside Lunch & Apple Pie at Cafe 1947',
            category: 'restaurant',
            location: 'Old Manali River Road',
            cost: 850,
            description:
              'Sip mountain herbal tea by the roaring Manalsu river with handmade wood-fired pizza.',
          },
          {
            time: '16:30',
            title: 'Jogini Waterfall Nature Hike',
            category: 'activities',
            location: 'Vashisht Village',
            cost: 0,
            description:
              'Scenic pine-scented trail leading to a 150-foot cascading mountain waterfall.',
          },
        ],
      },
      {
        day: 2,
        title: 'Solang Valley Adventure & Atal Tunnel Crossing',
        activities: [
          {
            time: '09:00',
            title: 'Solang Valley Paragliding & Cable Car Ride',
            category: 'activities',
            location: 'Solang Valley',
            cost: 3200,
            description:
              'Soar high above snow-capped Pir Panjal peaks with a certified tandem pilot.',
          },
          {
            time: '14:00',
            title: 'Drive through Atal Tunnel to Sissu Waterfall',
            category: 'sightseeing',
            location: 'Lahaul Valley',
            cost: 800,
            description:
              'Pass through the world longest highway tunnel above 10,000 feet into the stark mountain grandeur of Lahaul.',
          },
        ],
      },
      {
        day: 3,
        title: 'Vashisht Hot Sulphur Springs & Mall Road',
        activities: [
          {
            time: '09:30',
            title: 'Vashisht Natural Mineral Hot Springs',
            category: 'activities',
            location: 'Vashisht Village',
            cost: 0,
            description:
              'Rejuvenating natural hot spring baths known for therapeutic mineral properties.',
          },
          {
            time: '16:00',
            title: 'Manali Mall Road & Tibetan Monastery Market',
            category: 'shopping',
            location: 'Mall Road, Manali',
            cost: 1200,
            description:
              'Shop for handwoven Kullu shawls, pine nuts, and Himalayan dried fruits.',
          },
        ],
      },
    ],
  },
};

/**
 * Generate diverse, non-repeating multi-day plans for any arbitrary destination
 */
export const generateDynamicMultiDayFallback = (dest, days, travelersCount, budgetStyle) => {
  const cleanDest = dest.trim();
  const dayCount = Math.min(Math.max(1, Number(days) || 3), 30);
  const costMultiplier = budgetStyle === 'luxury' ? 2.2 : budgetStyle === 'budget' ? 0.6 : 1.0;

  const dayTemplates = [
    {
      title: `Arrival, Historic Center & Golden Hour Vista`,
      activities: [
        {
          time: '10:00',
          title: `Old Town & Heritage Landmarks Walking Tour`,
          category: 'sightseeing',
          location: `${cleanDest} Heritage Core`,
          cost: Math.round(250 * costMultiplier),
          description: `Discover the architectural origins, iconic monuments, and historic alleys that define the story of ${cleanDest}.`,
        },
        {
          time: '13:00',
          title: `Authentic Regional Lunch at Renowned Bistro`,
          category: 'restaurant',
          location: `Celebrated Dining District, ${cleanDest}`,
          cost: Math.round(850 * costMultiplier),
          description: `Savor authentic local specialties and chef-recommended recipes made with fresh local ingredients.`,
        },
        {
          time: '17:00',
          title: `Panoramic Sunset Vista & Scenic Promenade`,
          category: 'sightseeing',
          location: `${cleanDest} Sunset Hilltop / Waterfront`,
          cost: Math.round(150 * costMultiplier),
          description: `Watch the golden hour light up the city and surrounding landscape with panoramic view opportunities.`,
        },
      ],
    },
    {
      title: `Nature Trails, Cascading Waters & Countryside Excursion`,
      activities: [
        {
          time: '09:00',
          title: `Scenic Nature Trail & Hidden Waterfall Discovery`,
          category: 'activities',
          location: `${cleanDest} Valley / Eco Reserve`,
          cost: Math.round(400 * costMultiplier),
          description: `Escape into refreshing greenery with a gentle guided hike through scenic viewpoints and crystalline waters.`,
        },
        {
          time: '13:30',
          title: `Farm-to-Table Countryside Lunch`,
          category: 'restaurant',
          location: `Rustic Farmstead, ${cleanDest} Outskirts`,
          cost: Math.round(750 * costMultiplier),
          description: `Relax over organic countryside produce, wood-fired bread, and fresh herbal refreshments.`,
        },
        {
          time: '16:00',
          title: `Local Botanical Sanctuary & Flora Walk`,
          category: 'sightseeing',
          location: `${cleanDest} Botanical Gardens`,
          cost: Math.round(100 * costMultiplier),
          description: `Marvel at native floral species, shaded groves, and tranquil pond walks in the afternoon breeze.`,
        },
      ],
    },
    {
      title: `Artisanal Craftsmanship, Bazaars & Evening Cultural Show`,
      activities: [
        {
          time: '10:30',
          title: `Artisan Workshops & Traditional Handicraft Guilds`,
          category: 'culture',
          location: `Artisans Quarter, ${cleanDest}`,
          cost: Math.round(300 * costMultiplier),
          description: `Watch master artisans practice centuries-old crafts, pottery, weaving, and metalwork firsthand.`,
        },
        {
          time: '14:00',
          title: `Street Food Trail & Local Dessert Sampling`,
          category: 'restaurant',
          location: `Bustling Spice Market, ${cleanDest}`,
          cost: Math.round(500 * costMultiplier),
          description: `Sample authentic street delicacies, crispy snacks, and signature local confectionery from historic stalls.`,
        },
        {
          time: '19:00',
          title: `Live Traditional Folk Music & Cultural Evening`,
          category: 'culture',
          location: `${cleanDest} Cultural Amphitheatre`,
          cost: Math.round(600 * costMultiplier),
          description: `An immersive evening of traditional regional folk dances, live instrumentation, and storytelling.`,
        },
      ],
    },
    {
      title: `High Peak Panorama & Outdoor Thrill Adventure`,
      activities: [
        {
          time: '08:30',
          title: `High Altitude Ridge Safari & 360-Degree Lookout`,
          category: 'activities',
          location: `${cleanDest} High Plateau`,
          cost: Math.round(1200 * costMultiplier),
          description: `Ascend to the highest vantage point in the region for breath-taking panoramic cloud and mountain vistas.`,
        },
        {
          time: '13:00',
          title: `Highland Vista Cafe & Speciality Brew Tasting`,
          category: 'restaurant',
          location: `Ridge Crest Lounge, ${cleanDest}`,
          cost: Math.round(700 * costMultiplier),
          description: `Enjoy warm mountain delicacies accompanied by locally grown tea and artisanal coffee beans.`,
        },
        {
          time: '16:00',
          title: `Outdoor Adventure Park or River Kayaking`,
          category: 'activities',
          location: `${cleanDest} Outdoor Adventure Hub`,
          cost: Math.round(1500 * costMultiplier),
          description: `Enjoy ziplining, cycling trails, or peaceful river paddling amidst stunning natural formations.`,
        },
      ],
    },
    {
      title: `Leisure Morning, Artisan Souvenirs & Homeward Departure`,
      activities: [
        {
          time: '10:00',
          title: `Quiet Lakeside / Park Stroll & Cafe Brunch`,
          category: 'sightseeing',
          location: `${cleanDest} Lake Promenade`,
          cost: Math.round(400 * costMultiplier),
          description: `Unwind with a leisurely morning stroll capturing final photographic memories.`,
        },
        {
          time: '13:00',
          title: `Curated Souvenir Shopping & Local Produce Bazaar`,
          category: 'shopping',
          location: `Central Bazaar, ${cleanDest}`,
          cost: Math.round(1200 * costMultiplier),
          description: `Pick up authentic regional spices, handcrafted souvenirs, and local delicacies for friends and family.`,
        },
        {
          time: '16:00',
          title: `Comfortable Airport / Rail Station Transfer`,
          category: 'sightseeing',
          location: `${cleanDest} Transit Hub`,
          cost: Math.round(600 * costMultiplier),
          description: `Smooth, punctual departure transfer carrying unforgettable memories of ${cleanDest}.`,
        },
      ],
    },
  ];

  return {
    title: `${cleanDest} Comprehensive ${dayCount}-Day Discovery`,
    overview: `A hand-crafted multi-day journey through ${cleanDest}, curated for ${travelersCount} traveler(s) with diverse daily themes spanning historic quarters, pristine nature, artisanal heritage, and authentic dining.`,
    estimatedTotalBudget: Math.round(dayCount * 5500 * Number(travelersCount) * costMultiplier),
    recommendedStayArea: `${cleanDest} Scenic Central Quarter`,
    localTips: [
      `Book local transfers and major heritage site admissions in advance during peak season.`,
      `Carry cash for local artisan vendors, street food stalls, and regional transport.`,
      `Early morning hours (8 AM - 10 AM) are ideal for crowd-free photography and peaceful temple/nature visits.`,
    ],
    days: Array.from({ length: dayCount }, (_, idx) => {
      const template =
        idx === dayCount - 1 && dayCount > 1
          ? dayTemplates[dayTemplates.length - 1]
          : dayTemplates[idx % (dayTemplates.length - 1)];
      return {
        day: idx + 1,
        title: `Day ${idx + 1}: ${template.title}`,
        activities: template.activities,
        overnightStay:
          idx < dayCount - 1
            ? {
                name: `${cleanDest} Heritage Stay / Boutique Resort`,
                area: `${cleanDest} Central`,
                type: budgetStyle === 'luxury' ? 'Luxury Resort' : budgetStyle === 'budget' ? 'Homestay' : 'Boutique Hotel',
                estimatedPricePerNight: Math.round(3500 * costMultiplier),
                googleMapsQuery: `Hotels in ${cleanDest}, India`,
                reason: 'Centrally located for evening rest and next morning departure.',
              }
            : null,
      };
    }),
  };
};
