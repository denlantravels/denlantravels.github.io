// The places you've been. A name listed here gets colored in on the map.
// To add one, copy the name shown when you click it on the map.
//
// To add a trip, put it inside visits, oldest first. Example:
//   "Norway": { visits: [
//     { date: "June 2025", story: "What happened...", photos: ["WebsitePhotos/norway-1.jpg"] },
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
  "Ireland": {
    intro: "March 9–18, 2026. I visited the island of Ireland with my girlfriend, Sam, and her roommate and friend, Gabby, who was old enough to rent a car and drive us around the island.",
    regions: {
    "Dublin": { visits: [
      { date: "March 9–10, 2026", story: "We spent March 9 and 10 in Dublin. On the first day, we saw Trinity College and the Book of Kells, Temple Bar, Dublin Castle, the Molly Malone statue, and the National Gallery of Ireland. We ended the day grabbing a slice at DiFontaine’s Pizzeria, recommended by Gabby’s friend who was studying abroad in Dublin and joined us.\n\nWe started the second day at St. Michan’s crypts, then visited Kilmainham Gaol. For lunch we had Bambino, which I would say is quite literally the greatest slice of pizza I’ve ever had. We finished our sightseeing at St. Patrick’s Cathedral and Marsh’s Library, then had fish and chips and a Guinness at Doyle’s Pub. (P.S. Guinness is awful.)", photos: [
        { src: "WebsitePhotos/dublin-1.JPEG", caption: "Sam and me on the Trinity College grounds" },
        { src: "WebsitePhotos/dublin-2.jpeg", caption: "Sam and me in front of the Temple Bar" },
        { src: "WebsitePhotos/dublin-3.JPG", caption: "Sam and me (definitely) enjoying a Guinness" },
        { src: "WebsitePhotos/dublin-4.JPEG", caption: "Me at St. Patrick’s Cathedral" },
        { src: "WebsitePhotos/dublin-5.jpeg", caption: "Looking up at Gaia, Luke Jerram’s glowing Earth installation, suspended inside the historic Long Room of Trinity College Dublin’s Old Library" },
      ] },
      { date: "March 16–18, 2026", story: "We got back to Dublin late on March 16 and woke up there on St. Patrick’s Day. The parade was honestly a little underwhelming, and afterwards we didn’t have much of a plan. Gabby hung out with the friend we had seen earlier, and Sam and I tried a Shamrock Shake from McDonald’s. Sam said it kind of tasted like toothpaste and that it’s better back in the US. We woke up on March 18 and went to the airport to fly home.", photos: [] },
    ]},
    "Antrim": { visits: [
      { date: "March 11–12, 2026", story: "We picked up the rental car in Dublin on March 11 and headed for Belfast. We spent a couple of hours there, seeing St. George’s Market, the Cathedral Quarter, Belfast City Hall, and Belfast Castle. We then drove to Coleraine to stay in a hotel.\n\nOn March 12, we drove to the Giant’s Causeway, a bunch of basalt columns formed a long time ago. After that, we headed toward Derry/Londonderry.", photos: [
        { src: "WebsitePhotos/belfast-1.JPG", caption: "Belfast City Hall" },
        { src: "WebsitePhotos/belfast-2.JPEG", caption: "Me in a random alley in Belfast" },
        { src: "WebsitePhotos/giants-causeway-1.JPG", caption: "Ocean waves crashing against the basalt columns of the Giant’s Causeway" },
        { src: "WebsitePhotos/giants-causeway-2.JPG", caption: "They don’t tell you about the kilometer walk down to the viewpoint" },
      ] },
    ]},
    "Londonderry": { visits: [
      { date: "March 12, 2026", story: "After arriving in Derry, we grabbed some sandwiches for lunch at a local cafe and walked the famous city walls. We also stopped by Free Derry Corner and the Bloody Sunday Memorial. We then continued onward toward Galway.", photos: [
        { src: "WebsitePhotos/derry-1.JPG", caption: "Waterloo Street" },
        { src: "WebsitePhotos/derry-2.JPG", caption: "The Derry City Walls from below" },
        { src: "WebsitePhotos/derry-3.JPG", caption: "The view from on top of the Derry City Walls" },
      ] },
    ]},
    "Sligo": { visits: [
      { date: "March 12, 2026", story: "Along the way from Derry to Galway, we stopped for a few minutes to look at Benbulbin and stretch our legs.", photos: [
        { src: "WebsitePhotos/sligo-1.JPG", caption: "Benbulbin, a flat-topped, glaciated rock formation and mountain plateau in the Dartry Mountains" },
      ] },
    ]},
    "Galway": { visits: [
      { date: "March 12–13, 2026", story: "We finally arrived in Galway the night of March 12. We went into town to grab some more fish and chips at Monroe’s Tavern, recommended by Gabby’s friend who had studied abroad in Galway. Sam and Gabby had a bit to drink, and Sam discovered her love of cider at this very pub.\n\nOn March 13, we finally had a day with zero driving and spent all of it in Galway. We had a wonderful breakfast at An Tobar Nua, then continued on to Galway Cathedral, Quay Street, the Latin Quarter, and the Spanish Arch. It was a rainy day, so we spent some time in the Galway City Museum, which was free and got us warm. We had dinner at The Front Door Pub, decided afterwards that we didn’t like it, and went back to Monroe’s Tavern to finish off the night.", photos: [
        { src: "WebsitePhotos/galway-1.JPG", caption: "Quay Street" },
        { src: "WebsitePhotos/galway-2.JPG", caption: "Sam and me at Monroe’s Tavern" },
        { src: "WebsitePhotos/galway-3.JPEG", caption: "Sam and me walking back from Monroe’s Tavern" },
      ] },
    ]},
    "Clare": { visits: [
      { date: "March 14, 2026", story: "We woke up on March 14 and drove to Doolin, a quaint town with some colorful buildings that Sam had seen on Pinterest. We then continued on to the famous Cliffs of Moher, where we had a beautiful, sunny day, which is very rare in March. Then we drove down to Dingle to spend the night.", photos: [
        { src: "WebsitePhotos/doolin-1.JPG", caption: "The picturesque little town of Doolin" },
        { src: "WebsitePhotos/cliffs-of-moher-1.jpeg", caption: "Sam and me at the Cliffs of Moher" },
        { src: "WebsitePhotos/cliffs-of-moher-2.jpeg", caption: "A beautiful day at the Cliffs of Moher" },
      ] },
    ]},
    "Kerry": { visits: [
      { date: "March 14–15, 2026", story: "After arriving in Dingle on March 14, we got dinner at The Dingle Pub, followed by ice cream at Murphy’s Ice Cream.\n\nThe next morning, we set off on the Slea Head Drive, a famous road around the Dingle Peninsula with many places to stop. We held a baby lamb, saw Dunquin Pier, and stopped at other scenic spots. We then headed toward Killarney and got on the Ring of Kerry, another famous scenic route in Ireland. We stopped at Ladies View, Moll’s Gap, the Black Valley overlooks, and the Lakes of Killarney. We spent the night in Kenmare.", photos: [] },
    ]},
    "Cork": { visits: [
      { date: "March 16, 2026", story: "On the morning of March 16, we left Kenmare for Blarney Castle. We got there right when it opened and were first in line to kiss the famous Blarney Stone. They don’t tell you about the long climb to the top of the castle!\n\nWe then headed to Cork, where we walked around the English Market and saw St. Fin Barre’s Cathedral and Elizabeth Fort. Next was Cobh, home of the famous St. Colman’s Cathedral and the colorful “Deck of Cards” houses in front of it. After stopping for a few minutes in Cobh, we made the long trek back to Dublin.", photos: [] },
    ]},
  }},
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
      { date: "August 23, 2025", story: "I drove from my university in Duluth, MN, to Thunder Bay with my girlfriend, Sam, in a day to visit Canada for the first time. We grabbed lunch at a place called Nook, then went to the Terry Fox Monument and Hillcrest Park. On the way up the North Shore, we had stopped for breakfast at the Rustic Inn Cafe in Two Harbors, MN, where I forgot my debit card, so we had to stop there again on the way back.", photos: [
        { src: "WebsitePhotos/ontario-1.JPG", caption: "Sam and I at the Terry Fox National Historic Monument" },
      ] },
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
