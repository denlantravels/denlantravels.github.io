// The places you've been. A name listed here gets colored in on the map.
// To add one, copy the name shown when you click it on the map.
//
// To add a trip, put it inside visits, oldest first. Example:
//   "Norway": { visits: [
//     { date: "June 2025", story: "What happened...", photos: ["photos/norway-1.jpg"] },
//   ]},
// Use straight quotes, keep the commas, and match photo file names exactly.
const VISITED = {
  // Countries
  "Belgium": { visits: [] },
  "Estonia": { visits: [] },
  "Finland": { visits: [] },
  "Germany": { regions: {
    "Nordrhein-Westfalen": { visits: [
      { date: "August 16, 2025", story: "I visited Aachen with my girlfriend, Sam, on a day trip from Amsterdam, Netherlands. We got a German pretzel before our guided tour of Aachen Cathedral. I was really excited to learn about Charlemagne, and the guide said they’re 97% sure that Charlemagne’s remains are in the casket in the cathedral. We got a bratwurst for dinner before heading back to Amsterdam.", photos: [] },
    ]},
  }},
  "Ireland": { visits: [] },
  "Netherlands": { visits: [] },
  "Norway": { visits: [] },
  "Sweden": { visits: [] },
  "Northern Ireland": { visits: [] },
  "Antigua and Barbuda": { visits: [] },
  "Bahamas": { visits: [] },
  "Belize": { visits: [] },
  // Canada opens its own page because it has regions
  "Canada": { regions: {
    "Ontario": { visits: [
      { date: "August 23, 2025", story: "I drove from my university in Duluth, MN, to Thunder Bay with my girlfriend, Sam, in a day to visit Canada for the first time. We grabbed lunch at a place called Nook, then went to the Terry Fox Monument and Hillcrest Park. On the way up the North Shore, we had stopped for breakfast at the Rustic Inn Cafe in Two Harbors, MN, where I forgot my debit card, so we had to stop there again on the way back.", photos: [] },
    ]},
  }},
  "Haiti": { visits: [] },
  "Honduras": { visits: [] },
  "Jamaica": { visits: [] },
  "Mexico": { visits: [] },

  // United States
  "Minnesota": { visits: [] },
  "District of Columbia": { visits: [] },
  "Arizona": { visits: [] },
  "California": { visits: [] },
  "Delaware": { visits: [] },
  "Florida": { visits: [] },
  "Illinois": { visits: [] },
  "Indiana": { visits: [] },
  "Iowa": { visits: [] },
  "Maryland": { visits: [] },
  "Nevada": { visits: [] },
  "North Dakota": { visits: [] },
  "Ohio": { visits: [] },
  "Pennsylvania": { visits: [] },
  "South Carolina": { visits: [] },
  "Virginia": { visits: [] },
  "Wisconsin": { visits: [] },
  "Saint Thomas": { visits: [] },
  "Puerto Rico": { visits: [] },
};
