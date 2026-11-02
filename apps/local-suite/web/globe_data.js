(function () {
  "use strict";

  const anchors = [
    { id: "bisbee", name: "Bisbee / Copper Queen, Arizona", lat: 31.448, lon: -109.928, terms: ["copper queen mine", "bisbee"] },
    { id: "grandview", name: "Grandview Mine, Arizona", lat: 36.055, lon: -112.139, terms: ["grandview mine"] },
    { id: "mammoth", name: "Mammoth-St. Anthony Mine, Arizona", lat: 32.72, lon: -110.64, terms: ["mammoth-st. anthony mine", "mammoth-st. anthony"] },
    { id: "old-yuma", name: "Old Yuma Mine, Arizona", lat: 32.37, lon: -111.12, terms: ["old yuma mine"] },
    { id: "rowley", name: "Rowley Mine, Arizona", lat: 32.95, lon: -113.03, terms: ["rowley mine"] },
    { id: "christmas", name: "Christmas Mine, Arizona", lat: 33.06, lon: -110.74, terms: ["christmas mine"] },
    { id: "antler", name: "Antler Mine, Arizona", lat: 34.35, lon: -113.62, terms: ["antler mine"] },
    { id: "tombstone", name: "Tombstone, Arizona", lat: 31.713, lon: -110.067, terms: ["tombstone"] },
    { id: "arizona", name: "Arizona, USA", lat: 34.05, lon: -111.09, terms: ["arizona"] },
    { id: "merelani", name: "Merelani Hills, Tanzania", lat: -3.56, lon: 36.98, terms: ["merelani hills"] },
    { id: "mogok", name: "Mogok Valley, Myanmar", lat: 22.92, lon: 96.51, terms: ["mogok valley"] },
    { id: "tugtup", name: "Tugtup, Greenland", lat: 60.83, lon: -45.33, terms: ["tugtup"] },
    { id: "ilimaussaq", name: "Ilimaussaq, Greenland", lat: 60.98, lon: -45.95, terms: ["ilimaussaq"] },
    { id: "nuuk", name: "Nuuk, Greenland", lat: 64.18, lon: -51.72, terms: ["nuuk"] },
    { id: "san-benito", name: "San Benito County, California", lat: 36.58, lon: -120.88, terms: ["san benito county"] },
    { id: "death-valley", name: "Death Valley, California", lat: 36.53, lon: -116.93, terms: ["death valley"] },
    { id: "kramer", name: "Kramer District, California", lat: 35.03, lon: -117.65, terms: ["kramer district"] },
    { id: "owens-lake", name: "Owens Lake, California", lat: 36.44, lon: -117.95, terms: ["owens lake"] },
    { id: "green-river", name: "Green River Formation, USA", lat: 41.2, lon: -109.5, terms: ["green river formation"] },
    { id: "great-salt-lake", name: "Great Salt Lake, Utah", lat: 41.17, lon: -112.58, terms: ["great salt lake"] },
    { id: "ojuela", name: "Ojuela Mine, Mexico", lat: 25.63, lon: -103.47, terms: ["ojuela mine"] },
    { id: "chuquicamata", name: "Chuquicamata, Chile", lat: -22.31, lon: -68.93, terms: ["chuquicamata"] },
    { id: "copiapo", name: "Copiapo, Chile", lat: -27.37, lon: -70.33, terms: ["copiapo"] },
    { id: "tsumeb", name: "Tsumeb, Namibia", lat: -19.24, lon: 17.72, terms: ["tsumeb"] },
    { id: "wheal-gorland", name: "Wheal Gorland, Cornwall", lat: 50.22, lon: -5.17, terms: ["wheal gorland"] },
    { id: "cornwall", name: "Cornwall, England", lat: 50.42, lon: -4.83, terms: ["cornwall"] },
    { id: "whitby", name: "Whitby, England", lat: 54.49, lon: -0.61, terms: ["whitby"] },
    { id: "jáchymov", name: "Jachymov, Czech Republic", lat: 50.37, lon: 12.91, terms: ["jáchymov", "jachymov"] },
    { id: "laurion", name: "Lavrion, Greece", lat: 37.72, lon: 24.06, terms: ["laurium", "laurion", "lavrion"] },
    { id: "eifel", name: "Eifel, Germany", lat: 50.3, lon: 6.7, terms: ["eifel"] },
    { id: "ural", name: "Ural Mountains, Russia", lat: 57.0, lon: 59.0, terms: ["ural mountains"] },
    { id: "swiss-alps", name: "Swiss Alps", lat: 46.56, lon: 8.56, terms: ["swiss alps"] },
    { id: "alps", name: "Alps", lat: 46.5, lon: 10.0, terms: ["alps"] },
    { id: "mediterranean", name: "Mediterranean", lat: 35.0, lon: 18.0, terms: ["mediterranean"] },
    { id: "kashmir", name: "Kashmir", lat: 34.5, lon: 76.0, terms: ["kashmir"] },
    { id: "tibet", name: "Tibet", lat: 31.7, lon: 88.9, terms: ["tibet"] },
    { id: "pacific", name: "Pacific Regions", lat: 5.0, lon: -150.0, terms: ["pacific regions"] },
    { id: "french-polynesia", name: "French Polynesia", lat: -17.68, lon: -149.41, terms: ["french polynesia"] },
    { id: "antarctica", name: "Antarctica Meteorite Recovery Field", lat: -82.0, lon: 0.0, terms: ["antarctica"] },

    { id: "alaska", name: "Alaska, USA", lat: 64.2, lon: -152.3, terms: ["alaska"] },
    { id: "arkansas", name: "Arkansas, USA", lat: 34.9, lon: -92.4, terms: ["arkansas"] },
    { id: "california", name: "California, USA", lat: 36.78, lon: -119.42, terms: ["california"] },
    { id: "colorado", name: "Colorado, USA", lat: 39.0, lon: -105.5, terms: ["colorado"] },
    { id: "connecticut", name: "Connecticut, USA", lat: 41.6, lon: -72.7, terms: ["connecticut"] },
    { id: "georgia-usa", name: "Georgia, USA", lat: 32.7, lon: -83.5, terms: ["georgia, usa"] },
    { id: "idaho", name: "Idaho, USA", lat: 44.1, lon: -114.7, terms: ["idaho"] },
    { id: "illinois", name: "Illinois, USA", lat: 40.0, lon: -89.2, terms: ["illinois"] },
    { id: "maine", name: "Maine, USA", lat: 45.25, lon: -69.0, terms: ["maine"] },
    { id: "massachusetts", name: "Massachusetts, USA", lat: 42.4, lon: -71.4, terms: ["massachusetts"] },
    { id: "michigan", name: "Michigan, USA", lat: 44.3, lon: -85.6, terms: ["michigan"] },
    { id: "minnesota", name: "Minnesota, USA", lat: 46.3, lon: -94.2, terms: ["minnesota"] },
    { id: "missouri", name: "Missouri, USA", lat: 38.5, lon: -92.5, terms: ["missouri"] },
    { id: "montana", name: "Montana, USA", lat: 46.9, lon: -110.4, terms: ["montana"] },
    { id: "nevada", name: "Nevada, USA", lat: 39.3, lon: -116.6, terms: ["nevada"] },
    { id: "new-hampshire", name: "New Hampshire, USA", lat: 43.7, lon: -71.6, terms: ["new hampshire"] },
    { id: "new-jersey", name: "New Jersey, USA", lat: 40.1, lon: -74.5, terms: ["new jersey"] },
    { id: "new-mexico", name: "New Mexico, USA", lat: 34.5, lon: -106.0, terms: ["new mexico"] },
    { id: "new-york", name: "New York, USA", lat: 43.0, lon: -75.0, terms: ["new york"] },
    { id: "north-carolina", name: "North Carolina, USA", lat: 35.5, lon: -79.4, terms: ["north carolina"] },
    { id: "ohio", name: "Ohio, USA", lat: 40.4, lon: -82.8, terms: ["ohio"] },
    { id: "oklahoma", name: "Oklahoma, USA", lat: 35.6, lon: -97.5, terms: ["oklahoma"] },
    { id: "oregon", name: "Oregon, USA", lat: 44.0, lon: -120.5, terms: ["oregon"] },
    { id: "pennsylvania", name: "Pennsylvania, USA", lat: 41.0, lon: -77.5, terms: ["pennsylvania"] },
    { id: "south-dakota", name: "South Dakota, USA", lat: 44.4, lon: -100.2, terms: ["south dakota"] },
    { id: "tennessee", name: "Tennessee, USA", lat: 35.8, lon: -86.4, terms: ["tennessee"] },
    { id: "texas", name: "Texas, USA", lat: 31.0, lon: -99.9, terms: ["texas"] },
    { id: "utah", name: "Utah, USA", lat: 39.3, lon: -111.7, terms: ["utah"] },
    { id: "vermont", name: "Vermont, USA", lat: 44.0, lon: -72.7, terms: ["vermont"] },
    { id: "virginia", name: "Virginia, USA", lat: 37.5, lon: -78.8, terms: ["virginia"] },
    { id: "wyoming", name: "Wyoming, USA", lat: 43.0, lon: -107.6, terms: ["wyoming"] },
    { id: "united-states", name: "United States", lat: 39.8, lon: -98.6, terms: ["united states", "usa"] },

    { id: "afghanistan", name: "Afghanistan", lat: 33.9, lon: 67.7, terms: ["afghanistan"] },
    { id: "argentina", name: "Argentina", lat: -38.4, lon: -63.6, terms: ["argentina"] },
    { id: "armenia", name: "Armenia", lat: 40.1, lon: 45.0, terms: ["armenia"] },
    { id: "australia", name: "Australia", lat: -25.3, lon: 133.8, terms: ["australia", "tasmania"] },
    { id: "austria", name: "Austria", lat: 47.5, lon: 14.5, terms: ["austria"] },
    { id: "bolivia", name: "Bolivia", lat: -16.3, lon: -63.6, terms: ["bolivia"] },
    { id: "botswana", name: "Botswana", lat: -22.3, lon: 24.7, terms: ["botswana"] },
    { id: "brazil", name: "Brazil", lat: -14.2, lon: -51.9, terms: ["brazil"] },
    { id: "canada", name: "Canada", lat: 56.1, lon: -106.3, terms: ["canada"] },
    { id: "cambodia", name: "Cambodia", lat: 12.6, lon: 105.0, terms: ["cambodia"] },
    { id: "cameroon", name: "Cameroon", lat: 7.4, lon: 12.4, terms: ["cameroon"] },
    { id: "chile", name: "Chile", lat: -35.7, lon: -71.5, terms: ["chile"] },
    { id: "china", name: "China", lat: 35.9, lon: 104.2, terms: ["china"] },
    { id: "colombia", name: "Colombia", lat: 4.6, lon: -74.3, terms: ["colombia"] },
    { id: "congo", name: "Democratic Republic of Congo", lat: -4.0, lon: 21.8, terms: ["democratic republic of congo", "republic of congo"] },
    { id: "czechia", name: "Czech Republic", lat: 49.8, lon: 15.5, terms: ["czech republic"] },
    { id: "dominican-republic", name: "Dominican Republic", lat: 18.7, lon: -70.2, terms: ["dominican republic"] },
    { id: "egypt", name: "Egypt", lat: 26.8, lon: 30.8, terms: ["egypt"] },
    { id: "ethiopia", name: "Ethiopia", lat: 9.1, lon: 40.5, terms: ["ethiopia"] },
    { id: "finland", name: "Finland", lat: 61.9, lon: 25.7, terms: ["finland"] },
    { id: "france", name: "France", lat: 46.2, lon: 2.2, terms: ["france"] },
    { id: "germany", name: "Germany", lat: 51.2, lon: 10.4, terms: ["germany", "saxony", "stassfurt"] },
    { id: "greece", name: "Greece", lat: 39.1, lon: 21.8, terms: ["greece"] },
    { id: "greenland", name: "Greenland", lat: 72.0, lon: -40.0, terms: ["greenland"] },
    { id: "guatemala", name: "Guatemala", lat: 15.8, lon: -90.2, terms: ["guatemala"] },
    { id: "guinea", name: "Guinea", lat: 9.9, lon: -9.7, terms: ["guinea"] },
    { id: "iceland", name: "Iceland", lat: 65.0, lon: -19.0, terms: ["iceland"] },
    { id: "india", name: "India", lat: 20.6, lon: 79.0, terms: ["india"] },
    { id: "indonesia", name: "Indonesia", lat: -0.8, lon: 113.9, terms: ["indonesia"] },
    { id: "iran", name: "Iran", lat: 32.4, lon: 53.7, terms: ["iran"] },
    { id: "israel", name: "Israel", lat: 31.0, lon: 34.8, terms: ["israel"] },
    { id: "italy", name: "Italy", lat: 42.8, lon: 12.8, terms: ["italy", "sardinia", "sicily", "vesuvius"] },
    { id: "jamaica", name: "Jamaica", lat: 18.1, lon: -77.3, terms: ["jamaica"] },
    { id: "japan", name: "Japan", lat: 36.2, lon: 138.3, terms: ["japan"] },
    { id: "kazakhstan", name: "Kazakhstan", lat: 48.0, lon: 67.0, terms: ["kazakhstan"] },
    { id: "kenya", name: "Kenya", lat: -0.02, lon: 37.9, terms: ["kenya"] },
    { id: "kosovo", name: "Kosovo", lat: 42.6, lon: 20.9, terms: ["kosovo"] },
    { id: "madagascar", name: "Madagascar", lat: -18.8, lon: 46.9, terms: ["madagascar"] },
    { id: "malawi", name: "Malawi", lat: -13.3, lon: 34.3, terms: ["malawi"] },
    { id: "mali", name: "Mali", lat: 17.6, lon: -4.0, terms: ["mali"] },
    { id: "mexico", name: "Mexico", lat: 23.6, lon: -102.5, terms: ["mexico"] },
    { id: "morocco", name: "Morocco", lat: 31.8, lon: -7.1, terms: ["morocco"] },
    { id: "mozambique", name: "Mozambique", lat: -18.7, lon: 35.5, terms: ["mozambique"] },
    { id: "myanmar", name: "Myanmar", lat: 21.9, lon: 95.96, terms: ["myanmar"] },
    { id: "namibia", name: "Namibia", lat: -22.6, lon: 17.1, terms: ["namibia"] },
    { id: "nepal", name: "Nepal", lat: 28.4, lon: 84.1, terms: ["nepal"] },
    { id: "new-caledonia", name: "New Caledonia", lat: -20.9, lon: 165.6, terms: ["new caledonia"] },
    { id: "new-zealand", name: "New Zealand", lat: -40.9, lon: 174.9, terms: ["new zealand"] },
    { id: "nigeria", name: "Nigeria", lat: 9.1, lon: 8.7, terms: ["nigeria"] },
    { id: "norway", name: "Norway", lat: 60.5, lon: 8.5, terms: ["norway"] },
    { id: "pakistan", name: "Pakistan", lat: 30.4, lon: 69.3, terms: ["pakistan"] },
    { id: "peru", name: "Peru", lat: -9.2, lon: -75.0, terms: ["peru"] },
    { id: "philippines", name: "Philippines", lat: 12.9, lon: 121.8, terms: ["philippines", "luzon"] },
    { id: "poland", name: "Poland", lat: 51.9, lon: 19.1, terms: ["poland"] },
    { id: "portugal", name: "Portugal", lat: 39.4, lon: -8.2, terms: ["portugal"] },
    { id: "romania", name: "Romania", lat: 45.9, lon: 24.97, terms: ["romania"] },
    { id: "russia", name: "Russia", lat: 61.5, lon: 105.3, terms: ["russia", "sakha republic"] },
    { id: "serbia", name: "Serbia", lat: 44.0, lon: 21.0, terms: ["serbia"] },
    { id: "slovakia", name: "Slovakia", lat: 48.7, lon: 19.7, terms: ["slovakia"] },
    { id: "south-africa", name: "South Africa", lat: -30.6, lon: 22.9, terms: ["south africa"] },
    { id: "spain", name: "Spain", lat: 40.5, lon: -3.7, terms: ["spain"] },
    { id: "sri-lanka", name: "Sri Lanka", lat: 7.9, lon: 80.8, terms: ["sri lanka"] },
    { id: "sweden", name: "Sweden", lat: 60.1, lon: 18.6, terms: ["sweden"] },
    { id: "switzerland", name: "Switzerland", lat: 46.8, lon: 8.2, terms: ["switzerland"] },
    { id: "taiwan", name: "Taiwan", lat: 23.7, lon: 121.0, terms: ["taiwan"] },
    { id: "tajikistan", name: "Tajikistan", lat: 38.9, lon: 71.0, terms: ["tajikistan"] },
    { id: "tanzania", name: "Tanzania", lat: -6.4, lon: 34.9, terms: ["tanzania"] },
    { id: "thailand", name: "Thailand", lat: 15.9, lon: 101.0, terms: ["thailand"] },
    { id: "turkey", name: "Turkey", lat: 39.0, lon: 35.2, terms: ["turkey"] },
    { id: "uganda", name: "Uganda", lat: 1.37, lon: 32.3, terms: ["uganda"] },
    { id: "uk", name: "United Kingdom", lat: 54.0, lon: -2.0, terms: ["united kingdom", "england", "scotland", "wales"] },
    { id: "uruguay", name: "Uruguay", lat: -32.5, lon: -55.8, terms: ["uruguay"] },
    { id: "vietnam", name: "Vietnam", lat: 14.1, lon: 108.3, terms: ["vietnam"] },
    { id: "zambia", name: "Zambia", lat: -13.1, lon: 27.8, terms: ["zambia"] },
    { id: "zimbabwe", name: "Zimbabwe", lat: -19.0, lon: 29.2, terms: ["zimbabwe"] }
  ];

  const lookup = anchors.flatMap((anchor) => anchor.terms.map((term) => ({ anchor, term: term.toLowerCase() })))
    .sort((a, b) => b.term.length - a.term.length);

  function resolveLocality(locality) {
    const normalized = String(locality || "").toLowerCase();
    return lookup.find((entry) => normalized.includes(entry.term))?.anchor || null;
  }

  function buildMarkers(minerals) {
    const markerMap = new Map();
    const mappedMinerals = new Set();
    let mappedMentions = 0;
    let totalMentions = 0;

    minerals.forEach((mineral) => {
      const localities = [...new Set([...(mineral.localities || []), mineral.typeLocality].filter(Boolean))];
      localities.forEach((locality) => {
        totalMentions += 1;
        const anchor = resolveLocality(locality);
        if (!anchor) return;
        mappedMentions += 1;
        mappedMinerals.add(mineral.id);
        if (!markerMap.has(anchor.id)) {
          markerMap.set(anchor.id, { ...anchor, localityLabels: new Set(), minerals: new Map() });
        }
        const marker = markerMap.get(anchor.id);
        marker.localityLabels.add(locality);
        marker.minerals.set(mineral.id, mineral);
      });
    });

    const markers = [...markerMap.values()].map((marker) => ({
      ...marker,
      localityLabels: [...marker.localityLabels].sort(),
      minerals: [...marker.minerals.values()].sort((a, b) => a.name.localeCompare(b.name))
    })).sort((a, b) => b.minerals.length - a.minerals.length || a.name.localeCompare(b.name));

    return {
      markers,
      stats: {
        markerCount: markers.length,
        mineralCount: mappedMinerals.size,
        mappedMentions,
        totalMentions
      }
    };
  }

  window.LAPIDIS_GLOBE_DATA = { anchors, resolveLocality, buildMarkers };
})();
