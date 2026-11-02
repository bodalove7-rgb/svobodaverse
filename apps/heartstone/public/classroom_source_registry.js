(function (root, factory) {
  const registry = factory();
  if (typeof module === "object" && module.exports) module.exports = registry;
  root.SVOBODAVERSE_CLASSROOM_SOURCES = registry;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const reviewedOn = "2026-08-01";
  const definitions = [
    ["noaa-nssl-lightning-basics", "Severe Weather 101: Lightning Basics", "NOAA National Severe Storms Laboratory", "https://www.nssl.noaa.gov/education/svrwx101/lightning/", "official_science_education", "Core lightning and thunder physics"],
    ["noaa-nssl-lightning-types", "Severe Weather 101: Lightning Types", "NOAA National Severe Storms Laboratory", "https://www.nssl.noaa.gov/education/svrwx101/lightning/types/", "official_science_education", "Lightning family classification"],
    ["noaa-nssl-lightning-detection", "Severe Weather 101: Lightning Detection", "NOAA National Severe Storms Laboratory", "https://www.nssl.noaa.gov/education/svrwx101/lightning/detection/", "official_science_education", "Detection networks, LMA, and satellite observation"],
    ["noaa-nssl-lightning-faq", "Severe Weather 101: Lightning FAQ", "NOAA National Severe Storms Laboratory", "https://www.nssl.noaa.gov/education/svrwx101/lightning/faq/", "official_science_education", "Lightning appearance, processes, and open questions"],
    ["noaa-jetstream-thunder", "The Sound of Thunder", "National Oceanic and Atmospheric Administration", "https://prod-01-alb-www-noaa.woc.noaa.gov/jetstream/lightning/sound-of-thunder", "official_science_education", "Thunder shock-wave formation and propagation"],
    ["nws-lightning-safety", "Lightning Safety", "National Weather Service", "https://www.weather.gov/safety/lightning-safety", "official_safety_guidance", "Current national lightning safety guidance"],
    ["nws-phoenix-monsoon-safety", "Monsoon Safety", "National Weather Service Phoenix", "https://www.weather.gov/psr/MonsoonSafety", "official_regional_safety_guidance", "Arizona monsoon field context"],
    ["goes-r-glm", "Geostationary Lightning Mapper", "NOAA GOES-R Series", "https://www.goes-r.gov/spacesegment/glm.html", "official_instrument_reference", "Space-based optical lightning mapping"],
    ["nasa-spritacular", "Spritacular: Upper-atmosphere electrical phenomena", "NASA Science", "https://science.nasa.gov/science-research/earth-science/spritacular/", "official_science_feature", "Sprites, ELVES, halos, jets, and open research questions"],
    ["nasa-gigantic-jet-2025", "A Gigantic Jet Caught on Camera", "NASA Science", "https://science.nasa.gov/science-research/heliophysics/a-gigantic-jet-caught-on-camera-a-spritacular-moment-for-nasa-astronaut-nicole-ayers/", "official_science_feature", "2025 ISS observation and gigantic-jet scale"],
    ["nasa-elves-scale", "Juno Data Indicates Sprites or ELVES Frolic in Jupiter's Atmosphere", "NASA", "https://www.nasa.gov/centers-and-facilities/jpl/juno-data-indicates-sprites-or-elves-frolic-in-jupiters-atmosphere/", "official_science_feature", "Earth ELVE scale used for planetary comparison"],
    ["nasa-storms-from-space", "Studying Storms from the Space Station", "NASA", "https://www.nasa.gov/missions/station/iss-research/studying-storms-from-space-station/", "official_science_feature", "Space-station study of terrestrial gamma-ray flashes and upper-atmosphere electrical events"],
    ["wmo-megaflash-record-2025", "WMO certifies megaflash lightning record in USA", "World Meteorological Organization", "https://wmo.int/news/media-centre/wmo-certifies-megaflash-lightning-record-usa", "official_record_assessment", "Longest-distance and longest-duration lightning records"],
    ["noaa-lightning-hotspots", "Where Are the Lightning Hotspots on Earth?", "NOAA Institutional Repository", "https://repository.library.noaa.gov/view/noaa/52453", "peer_reviewed_research", "Global lightning climatology and Lake Maracaibo hotspot"],
    ["founders-dalibard-1752", "Thomas-Francois Dalibard's account of the Marly-la-Ville experiment", "Founders Online, National Archives", "https://founders.archives.gov/documents/Franklin/01-04-02-0105", "primary_historical_source", "Franklin proposal and Dalibard experiment chronology"],
    ["loc-franklin-electricity-1753", "Experiments and observations on electricity", "Library of Congress", "https://www.loc.gov/item/04006387/", "primary_historical_source", "Franklin's published electrical experiments"],
    ["nature-fulgurite-phosphorus-2021", "Lightning strikes as a major facilitator of prebiotic phosphorus reduction on early Earth", "Nature Communications", "https://www.nature.com/articles/s41467-021-21849-2", "peer_reviewed_open_access", "Fulgurite microscopy, mineral chemistry, and early-Earth implications"],
    ["srep-fulgurite-microstructures-2021", "Lightning-induced high temperature and pressure microstructures in surface and subsurface fulgurites", "Scientific Reports / PubMed Central", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8586016/", "peer_reviewed_open_access", "Optical, SEM, and TEM fulgurite microstructures"],
    ["srep-experimental-fulgurites-2023", "Experimental fulgurites under controlled lightning discharge conditions", "Scientific Reports / PubMed Central", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10356921/", "peer_reviewed_open_access", "Controlled discharge and SEM evidence"],
    ["noaa-cloud-lightning-photo", "Cloud-to-cloud lightning photograph", "NOAA Photo Library / NSSL", "https://www.noaa.gov/noaa-collections/photo-library/nssl0014jpg", "official_public_domain_media", "Visible lightning morphology"],
  ];

  const sources = definitions.map(([id, title, organization, url, sourceClass, evidenceRole]) => Object.freeze({
    id,
    title,
    organization,
    url,
    sourceClass,
    evidenceRole,
    reviewedOn,
  }));
  const sourceById = Object.freeze(Object.fromEntries(sources.map((source) => [source.id, source])));

  return Object.freeze({
    version: "0.2.0",
    status: "lightning_v0.2a_reviewed_source_registry",
    reviewedOn,
    sources: Object.freeze(sources),
    sourceById,
    getSource(id) { return sourceById[id] || null; },
  });
});
