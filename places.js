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
  "Germany": { visits: [] },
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
      { date: "August 23, 2025", story: "", photos: [] },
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
