const mapSearch = (place) => `https://maps.google.com/?q=${encodeURIComponent(place)}`

export const nearbyLocationsByCity = {
  Nashik: [
    {
      name: 'Sula Vineyards',
      minutes: 25,
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1400&q=85',
      description: 'A well-known vineyard and visitor destination near Nashik.',
      mapUrl: mapSearch('Sula Vineyards Nashik'),
      time : "10 mins"
    },
    {
      name: 'Pandavleni Caves',
      minutes: 15,
      image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=85',
      description: 'Historic rock-cut caves overlooking the Nashik area.',
      mapUrl: mapSearch('Pandavleni Caves Nashik'),
    },
    {
      name: 'Kalaram Temple',
      minutes: 15,
      image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=85',
      description: 'A landmark temple in the old city of Nashik.',
      mapUrl: mapSearch('Kalaram Temple Nashik'),
    },
    {
      name: 'Nashik Road Railway Station',
      minutes: 20,
      image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1400&q=85',
      description: 'A major rail connection serving Nashik.',
      mapUrl: mapSearch('Nashik Road Railway Station'),
    },
    {
      name: 'Nashik Airport',
      minutes: 35,
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=85',
      description: 'Airport access for the Nashik region.',
      mapUrl: mapSearch('Nashik Airport'),
    },
  ],
  Pune: [
    {
      name: 'Aga Khan Palace',
      minutes: 15,
      image: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=85',
      description: 'A historic palace and landmark in Pune.',
      mapUrl: mapSearch('Aga Khan Palace Pune'),
    },
    {
      name: 'Shaniwar Wada',
      minutes: 20,
      image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1400&q=85',
      description: 'A historic fortification in the heart of Pune.',
      mapUrl: mapSearch('Shaniwar Wada Pune'),
    },
    {
      name: 'Sinhagad Fort',
      minutes: 60,
      image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=85',
      description: 'A hilltop fort and popular regional destination.',
      mapUrl: mapSearch('Sinhagad Fort Pune'),
    },
    {
      name: 'Pune Railway Station',
      minutes: 15,
      image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1400&q=85',
      description: 'A major rail connection serving Pune.',
      mapUrl: mapSearch('Pune Railway Station'),
    },
    {
      name: 'Pune Airport',
      minutes: 20,
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=85',
      description: 'Airport access for the Pune region.',
      mapUrl: mapSearch('Pune Airport'),
    },
  ],
  Mumbai: [
    {
      name: 'Gateway of India',
      minutes: 50,
      image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1400&q=85',
      description: 'An iconic waterfront landmark in South Mumbai.',
      mapUrl: mapSearch('Gateway of India Mumbai'),
    },
    {
      name: 'Marine Drive',
      minutes: 45,
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=85',
      description: 'A celebrated promenade along Mumbai’s coast.',
      mapUrl: mapSearch('Marine Drive Mumbai'),
    },
    {
      name: 'Juhu Beach',
      minutes: 35,
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=85',
      description: 'A popular beach on Mumbai’s western coastline.',
      mapUrl: mapSearch('Juhu Beach Mumbai'),
    },
    {
      name: 'Chhatrapati Shivaji Maharaj Terminus',
      minutes: 50,
      image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1400&q=85',
      description: 'A major historic railway station in Mumbai.',
      mapUrl: mapSearch('Chhatrapati Shivaji Maharaj Terminus'),
    },
    {
      name: 'Mumbai International Airport',
      minutes: 40,
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=85',
      description: 'International air connections for Mumbai.',
      mapUrl: mapSearch('Chhatrapati Shivaji Maharaj International Airport'),
    },
  ],
}
